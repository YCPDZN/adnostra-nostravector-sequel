// =====================================================================
//  MODEL LOADING
// =====================================================================
// Every character model ships twice: as a binary assets/<name>.glb and as a script that sets window[global] to the same
// bytes in base64, so the game still runs from a double-click (a page opened from disk can't fetch() a local file).
//
// Phones had trouble with the base64 route: a 10 MB script, then a 10 MB string, then a 10 MB data: URL, all alive at
// once while the model parsed. That could fail outright on a phone (the Governor's "MODEL UNAVAILABLE" on the splash
// screen; the other characters failed silently and just weren't in the world). So:
//  - served over http(s), the .glb is fetched directly: a quarter smaller, and no huge strings at all;
//  - from disk (or if that fetch fails), the script is loaded and its base64 decoded in pieces, then dropped;
//  - if the model doesn't parse, it's parsed again with plain <img> texture decoding (in three.js a single texture
//    that won't decode as an ImageBitmap rejects the whole model, and some mobile browsers refuse ImageBitmap options);
//  - and if all of that fails, the whole load is tried once more (a dropped connection on a phone network).
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const CAN_FETCH = typeof location !== 'undefined' && /^https?:$/.test(location.protocol);

async function fetchGLB(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  const buf = await r.arrayBuffer();
  if (buf.byteLength < 12 || new Uint32Array(buf, 0, 1)[0] !== 0x46546C67) throw new Error(`${url} is not a glTF binary`);   // 'glTF'
  return buf;
}

function loadScript(src, bust) {
  return new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = bust ? src + (src.includes('?') ? '&' : '?') + 'r=' + Date.now() : src;
    s.onload = () => { s.remove(); res(); };
    s.onerror = () => { s.remove(); rej(new Error('Could not load ' + src)); };
    document.head.appendChild(s);
  });
}

// base64 to bytes a megabyte at a time, so a phone never holds a second full-size copy as a string
function decodeB64(b64) {
  let pad = 0; while (pad < 2 && b64.charCodeAt(b64.length - 1 - pad) === 61) pad++;
  const out = new Uint8Array(b64.length / 4 * 3 - pad);
  const STEP = 1 << 20;   // a multiple of 4
  let o = 0;
  for (let i = 0; i < b64.length; i += STEP) {
    const bin = atob(b64.slice(i, i + STEP));
    for (let k = 0; k < bin.length; k++) out[o++] = bin.charCodeAt(k);
  }
  return out.buffer;
}

async function scriptGLB(script, global, bust) {
  await loadScript(script, bust);
  const b64 = window[global]; window[global] = null;
  if (typeof b64 !== 'string' || b64.length < 16 || b64.length % 4) throw new Error(script + ' did not load completely');
  return decodeB64(b64);
}

// a GLTFLoader plugin that makes the parser decode textures through <img> instead of createImageBitmap
const imgTextures = parser => { parser.textureLoader = new THREE.TextureLoader(parser.options.manager); return { name: 'img_textures' }; };

function parse(buf, plain) {
  const loader = new GLTFLoader();
  if (plain) loader.register(imgTextures);
  return new Promise((res, rej) => loader.parse(buf, '', res, e => rej(e instanceof Error ? e : new Error(String(e && e.message || e)))));
}

async function attempt({ glb, script, global }, bust, progress) {
  let buf = null, why = '';
  if (glb && CAN_FETCH) { try { buf = await fetchGLB(glb + (bust ? '?r=' + Date.now() : '')); } catch (e) { why = e.message; } }
  if (!buf) {
    try { buf = await scriptGLB(script, global, bust); }
    catch (e) { throw new Error(why ? why + '; ' + e.message : e.message); }
  }
  progress?.(0.7);
  try { return await parse(buf, false); }
  catch (e) {
    console.warn('Retrying ' + (glb || script) + ' with <img> textures:', e);
    return await parse(buf, true);
  }
}

// Resolves with the parsed glTF ({ scene, ... }). `progress` (optional) gets 0.7 once the bytes are in.
export async function loadGLB(src, progress) {
  try { return await attempt(src, false, progress); }
  catch (e) {
    console.warn('Retrying ' + (src.glb || src.script) + ':', e);
    try { return await attempt(src, true, progress); }
    catch (e2) { throw new Error(`${(src.glb || src.script).replace(/^.*\//, '')}: ${e2.message}`); }
  }
}
