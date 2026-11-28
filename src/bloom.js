// =====================================================================
//  STABLE BLOOM
// =====================================================================
// three.js's UnrealBloomPass, with a bright-pass that doesn't flicker.
//
// The stock bright-pass is a hard switch: a pixel just over the threshold blooms at its full brightness, one just under
// blooms not at all (smoothWidth 0.01). In daylight, sunlit whitewash, sand, armour highlights and the sky by the sun sit
// right at that line, so as the camera moves, the sun shifts or dynamic resolution steps, whole patches of the frame
// switch their glow on and off from one frame to the next. It also takes one sample per bloom pixel, so a thin glowing
// line or a single hot specular pixel (a "firefly") is caught on one frame and missed on the next; and a NaN or Inf
// pixel, which some mobile GPUs produce now and then, gets blurred into a flashing square.
//
// This bright-pass instead:
//   - drops anything that isn't a finite, non-negative number, so one bad pixel can never spread;
//   - takes four filtered taps (a 4x4 block of the full-resolution frame) instead of one, so a thin glowing line or a
//     small highlight is caught on every frame, not every other one;
//   - caps each tap's brightness, so a single hot pixel can't outshine its block;
//   - fades the glow in over a soft knee below the threshold instead of switching it on at a line, so nothing sits on
//     the line to flicker across. Above the threshold it passes the full colour, as the stock pass does, so the glow
//     looks the same.
import * as THREE from 'three';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

const BrightPass = {
  uniforms: {
    tDiffuse: { value: null },
    luminosityThreshold: { value: 0.9 },   // the name UnrealBloomPass.render() writes each frame
    knee: { value: 0.2 },                  // the glow fades in over this much brightness below the threshold
    maxLum: { value: 8.0 },                // brightest a single tap may be (emissives top out around 5)
    texel: { value: new THREE.Vector2(1 / 1024, 1 / 1024) },   // one pixel of the full-resolution frame
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float luminosityThreshold, knee, maxLum;
    uniform vec2 texel;
    varying vec2 vUv;
    float lumOf(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    vec3 tap(vec2 o) {
      vec3 c = texture2D(tDiffuse, vUv + o * texel).rgb;
      float l = lumOf(c);
      if (!(l >= 0.0 && l < 60000.0) || c.r < 0.0 || c.g < 0.0 || c.b < 0.0) return vec3(0.0);   // NaN, Inf or negative
      if (l > maxLum) { c *= maxLum / l; l = maxLum; }
      return c * smoothstep(luminosityThreshold - knee, luminosityThreshold, l);   // each tap is thresholded on its own
    }
    void main() {
      gl_FragColor = vec4(0.25 * (tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0))), 1.0);
    }`,
};

export class StableBloomPass extends UnrealBloomPass {
  constructor(resolution, strength, radius, threshold) {
    super(resolution, strength, radius, threshold);
    this.materialHighPassFilter.dispose();
    this.highPassUniforms = THREE.UniformsUtils.clone(BrightPass.uniforms);
    this.highPassUniforms.luminosityThreshold.value = threshold;
    this.materialHighPassFilter = new THREE.ShaderMaterial({ uniforms: this.highPassUniforms, vertexShader: BrightPass.vertexShader, fragmentShader: BrightPass.fragmentShader });
  }
  setSize(width, height) {
    super.setSize(width, height);
    if (this.highPassUniforms && this.highPassUniforms.texel) this.highPassUniforms.texel.value.set(1 / Math.max(1, width), 1 / Math.max(1, height));
  }
}
