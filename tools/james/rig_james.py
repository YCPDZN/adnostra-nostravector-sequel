"""James Brown: rig the simplified Tripo mesh with the Ascendant soldier's 19-bone skeleton
(same bone names, so src/soldier.js animates him), lift his scythe out of the body and fix it rigidly
to his right hand, weight the cape to the torso, build a small vertex-coloured copy for distant
rendering, and write james_rigged.glb + james.js.
Inputs: lo.npz (P, N, UV, F of the simplified mesh), james_static.glb (textures), lod.bin (LOD faces)."""
import numpy as np, json, struct, base64, io, sys
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra, connected_components
S = 1.98   # model units -> metres (James stands 1.85 m; the scythe's tip, at 1.0, is just short of 2 m)

M = np.load('lo.npz'); P, N, UV, F = M['P'].astype(np.float64), M['N'], M['UV'], M['F']
x, y, z = P[:, 0], P[:, 1], P[:, 2]; ax = np.abs(x)
# ---------------------------------------------------------------- skeleton (model units, +X = character's left, faces +Z)
# He stands holding the scythe across his body: right fist low by the hip on the shaft, left fist high by the chest.
J = {}
def add(n, p, pos): J[n] = (p, np.array(pos, float))
add('hips', None, (0, 0.47, 0.0)); add('spine', 'hips', (0, 0.56, 0.0)); add('chest', 'spine', (0, 0.66, -0.005))
add('neck', 'chest', (0, 0.79, -0.01)); add('head', 'neck', (0, 0.835, 0.0))
add('clavL', 'chest', (0.04, 0.76, -0.02)); add('uarmL', 'clavL', (0.14, 0.715, -0.02)); add('farmL', 'uarmL', (0.175, 0.565, -0.01)); add('handL', 'farmL', (0.112, 0.60, 0.08))
add('thighL', 'hips', (0.065, 0.44, 0.0)); add('shinL', 'thighL', (0.083, 0.26, 0.0)); add('footL', 'shinL', (0.115, 0.075, -0.02))
add('clavR', 'chest', (-0.04, 0.76, -0.02)); add('uarmR', 'clavR', (-0.145, 0.715, -0.025)); add('farmR', 'uarmR', (-0.195, 0.568, 0.02)); add('handR', 'farmR', (-0.152, 0.458, 0.076))
add('thighR', 'hips', (-0.065, 0.44, 0.0)); add('shinR', 'thighR', (-0.094, 0.26, 0.0)); add('footR', 'shinR', (-0.115, 0.075, -0.02))
names = list(J.keys()); idx = {n: i for i, n in enumerate(names)}
tail = {'hips': (0, 0.56, 0.0), 'spine': (0, 0.66, -0.005), 'chest': (0, 0.78, -0.01), 'neck': (0, 0.835, 0.0), 'head': (0, 0.93, 0.0),
        'clavL': (0.14, 0.715, -0.02), 'uarmL': (0.175, 0.565, -0.01), 'farmL': (0.112, 0.60, 0.08), 'handL': (0.095, 0.625, 0.115),
        'thighL': (0.083, 0.26, 0.0), 'shinL': (0.115, 0.075, -0.02), 'footL': (0.12, 0.01, 0.09),
        'clavR': (-0.145, 0.715, -0.025), 'uarmR': (-0.195, 0.568, 0.02), 'farmR': (-0.152, 0.458, 0.076), 'handR': (-0.135, 0.43, 0.095),
        'thighR': (-0.094, 0.26, 0.0), 'shinR': (-0.115, 0.075, -0.02), 'footR': (-0.12, 0.01, 0.09)}
def seg_dist(p, a, b):
    ab = b - a; t = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1); return np.linalg.norm(p - (a + t[:, None] * ab), axis=1)
def bone_d(ns): return np.min([seg_dist(P, J[n][1], np.array(tail[n])) for n in ns], 0)

# welded adjacency (seams share weights)
_, inv = np.unique(P.round(6), axis=0, return_inverse=True); inv = inv.ravel(); nW = inv.max() + 1
e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); e = inv[e]; e = np.concatenate([e, e[:, ::-1]])
A = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(nW, nW)).tocsr(); A.data[:] = 1
G = coo_matrix((np.ones(len(inv)), (np.arange(len(inv)), inv)), shape=(len(inv), nW)).tocsr()
adj = G @ A @ G.T

# ---------------------------------------------------------------- the scythe
# The whole weapon lies in one plane in front of him. The shaft is fitted as a line through two stretches no hand
# touches (below the right fist, and between the left fist and the blade); the blade is everything high and out to his
# left in that plane. Loose bits left over once it is cut out (the red cords tied round the shaft) go with it.
lower = (x > -0.33) & (x < -0.2) & (y > 0.22) & (y < 0.37) & (z > 0.04)
upper = (x > 0.13) & (x < 0.215) & (y > 0.66) & (y < 0.75) & (z > 0.06)
blade_core = ((x > 0.23) & (y > 0.45)) | (y > 0.95)
Sh = np.vstack([P[lower], P[upper]]); sc0 = Sh.mean(0); su = np.linalg.svd(Sh - sc0)[2][0]
st = (P - sc0) @ su; sd = np.linalg.norm((P - sc0) - st[:, None] * su, axis=1)
Q = np.vstack([P[blade_core], P[lower], P[upper]]); qc = Q.mean(0); qn = np.linalg.svd(Q - qc)[2][2]
blade = ((y > 0.935) | ((x > 0.07) & (y > 0.86)) | ((x > 0.215) & (y > 0.44))) & (np.abs((P - qc) @ qn) < 0.05)
scythe = blade | ((sd < 0.016) & (z > 0.03))
Fb = F[~scythe[F].any(1)]
eb = inv[np.concatenate([Fb[:, [0, 1]], Fb[:, [1, 2]], Fb[:, [2, 0]]])]
ncc, lab = connected_components(coo_matrix((np.ones(len(eb)), (eb[:, 0], eb[:, 1])), shape=(nW, nW)), directed=False)
usedw = np.zeros(nW, bool); usedw[inv[Fb.ravel()]] = True
big = np.bincount(lab[usedw], minlength=ncc).argmax()
scythe |= usedw[inv] & (lab[inv] != big)
print('scythe verts', scythe.sum(), 'of', len(P))

# ---------------------------------------------------------------- regions
legd = bone_d(('thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR')); armd = bone_d(('uarmL', 'farmL', 'handL', 'uarmR', 'farmR', 'handR'))
# cape: the sheet hanging behind him and round his sides, clear of the legs, arms and boots
cape = (y < 0.70) & (y > 0.03) & ((z < -0.072) | ((ax > 0.125) & (z < 0.01) & (y < 0.5))) & (legd > 0.062) & (armd > 0.07) & ~scythe
cape &= ~((y < 0.08) & (legd < 0.11))
Aco = adj.tocoo(); m = Aco.row != Aco.col
el = np.linalg.norm(P[Aco.row[m]] - P[Aco.col[m]], axis=1) + 1e-6
Gd = coo_matrix((el, (Aco.row[m], Aco.col[m])), shape=adj.shape).tocsr()
def seeds(n, r=0.035): a_, b_ = J[n][1], np.array(tail[n]); return np.nonzero(seg_dist(P, a_, b_) < r)[0]
armS = np.concatenate([seeds(n) for n in ('farmL', 'farmR', 'handL', 'handR')]); armS = armS[(ax[armS] > 0.085) & ~cape[armS] & ~scythe[armS]]
bodyS = np.concatenate([seeds(n) for n in ('hips', 'spine', 'chest', 'thighL', 'thighR', 'shinL', 'shinR')]); bodyS = bodyS[(ax[bodyS] < 0.09) & ~cape[bodyS] & ~scythe[bodyS]]
da = dijkstra(Gd, indices=armS, min_only=True); db = dijkstra(Gd, indices=bodyS, min_only=True)
isarm = (da < db) & (y < 0.69) & (y > 0.39) & (ax > 0.075) & ~cape & ~scythe
band = (y >= 0.66) & (y < 0.72) & (ax > 0.115) & ~cape & ~isarm & ~scythe   # armpit: upper arm blended with chest
shoulder = (y >= 0.68) & (ax > 0.12) & ~scythe                              # the spiked pauldrons ride on the upper arm
print('arm verts', isarm.sum(), 'cape verts', cape.sum())

_dl = bone_d(('thighL', 'shinL', 'footL')); _dr = bone_d(('thighR', 'shinR', 'footR'))
_ls = np.where(_dl < _dr, 1.0, -1.0); _lw = np.zeros(nW); np.add.at(_lw, inv, _ls); legside = np.where(_lw[inv] >= 0, 1, -1)   # seam copies agree
D = np.full((len(P), len(names)), np.inf)
for n in names:
    a, b = J[n][1], np.array(tail[n]); d = seg_dist(P, a, b)
    sd_ = n[-1] if n[-1] in 'LR' else None
    ok = np.ones(len(P), bool)
    if sd_ and n.startswith(('thigh', 'shin', 'foot')): ok &= legside == (1 if sd_ == 'L' else -1)
    elif sd_: ok &= (np.sign(x) == (1 if sd_ == 'L' else -1)) | (ax < 1e-4)
    if n.startswith(('uarm', 'farm', 'hand')): ok &= isarm | ((shoulder | band) & n.startswith('uarm'))
    elif n.startswith(('thigh', 'shin', 'foot')): ok &= (y < 0.47) & ~isarm & ~cape
    elif n.startswith('clav'): ok &= (y > 0.68) & ~isarm & ~cape
    else: ok &= ~isarm
    if n == 'head': ok &= y > 0.825
    if n == 'neck': ok &= y > 0.77
    D[ok, idx[n]] = d[ok]
W = 1 / np.maximum(D, 0.004) ** 4; W[~np.isfinite(D)] = 0
bad = W.sum(1) == 0
if bad.any():
    Dall = np.stack([seg_dist(P[bad], J[n][1], np.array(tail[n])) for n in names], 1); W[bad, Dall.argmin(1)] = 1
W /= W.sum(1, keepdims=True)
# cape: torso by height, and the hem follows the legs a little so a stride swings it
cy = y[cape]; cw = np.zeros((cape.sum(), len(names)))
t = np.clip((cy - 0.47) / 0.2, 0, 1); cw[:, idx['chest']] = t * 0.6; cw[:, idx['spine']] = t * 0.4 + (1 - t) * 0.35; cw[:, idx['hips']] = (1 - t) * 0.65
leg = np.clip((0.4 - cy) / 0.3, 0, 1) * 0.45
sideL = x[cape] > 0
cw *= (1 - leg)[:, None]
cw[sideL, idx['thighL']] += leg[sideL]; cw[~sideL, idx['thighR']] += leg[~sideL]
W[cape] = cw
E = np.isfinite(D) | (W > 0)
for _ in range(3):
    W = 0.5 * W + 0.5 * np.asarray(adj @ W) / np.maximum(np.asarray(adj.sum(1)), 1)
    W *= E; W /= np.maximum(W.sum(1, keepdims=True), 1e-12)
W[cape] = cw  # keep the cape exact (smoothing would leak leg weight across the waist)
W[scythe] = 0; W[scythe, idx['handR']] = 1   # the scythe is rigid in his right fist (the game's IK keeps the left fist on the shaft)
top = np.argsort(-W, 1)[:, :4]; tw = np.take_along_axis(W, top, 1); tw /= tw.sum(1, keepdims=True)
jt, wt = top.astype(np.uint8), tw.astype(np.float32)
# cut the triangles that bridge the scythe to his body (they would stretch when the scythe swings), and those that
# fuse a fist to the hip or one boot to the other
dom = np.array(names)[top[:, 0]]
grp = np.full(len(P), 'body', object)
for sd_ in 'LR':
    grp[np.isin(dom, ['uarm' + sd_, 'farm' + sd_, 'hand' + sd_])] = 'arm' + sd_
    grp[np.isin(dom, ['thigh' + sd_, 'shin' + sd_, 'foot' + sd_])] = 'leg' + sd_
grp[np.isin(dom, ['hips', 'spine'])] = 'hips'
grp[scythe] = 'scythe'
G3 = grp[F]
def has(g): return (G3 == g).any(1)
bridge = (has('scythe') & ~(G3 == 'scythe').all(1)) | (has('armL') & has('armR'))
bridge |= ((has('armL') | has('armR')) & (has('hips') | has('legL') | has('legR'))) | (has('legL') & has('legR') & (P[F][:, :, 1].max(1) < 0.42))
print('bridging triangles cut:', int(bridge.sum()))
F = F[~bridge]
np.savez('james_weights.npz', jt=jt, wt=wt, F=F, scythe=scythe)

# ---------------------------------------------------------------- distant copy: positions-only simplification, colours from the texture
src = open('james_static.glb', 'rb').read(); jl = struct.unpack('<I', src[12:16])[0]; SJ = json.loads(src[20:20 + jl]); SB = src[20 + jl + 8:]
def img_bytes(i): bv = SJ['bufferViews'][SJ['images'][i]['bufferView']]; o = bv.get('byteOffset', 0); return SB[o:o + bv['byteLength']]
mat = SJ['materials'][0]; base_i = SJ['textures'][mat['pbrMetallicRoughness']['baseColorTexture']['index']]['source']
tex = np.asarray(Image.open(io.BytesIO(img_bytes(base_i))).convert('RGB')).astype(np.float32) / 255
th, tw_ = tex.shape[:2]
col = tex[np.clip((UV[:, 1] * th).astype(int), 0, th - 1), np.clip((UV[:, 0] * tw_).astype(int), 0, tw_ - 1)]
wpos = inv; Pw = np.zeros((nW, 3)); Pw[wpos] = P
Cw = np.zeros((nW, 3)); np.add.at(Cw, wpos, col); Cw /= np.bincount(wpos, minlength=nW)[:, None]
if len(sys.argv) > 1 and sys.argv[1] == 'lodin':
    with open('lodin.bin', 'wb') as f:
        np.array([nW, nW, len(F)], np.int32).tofile(f); Pw.tofile(f); np.arange(nW, dtype=np.int32).tofile(f); wpos[F].astype(np.int32).tofile(f)
    print('wrote lodin.bin'); sys.exit()
d = open('lod.bin', 'rb').read(); n = struct.unpack('<i', d[:4])[0]; LF = np.frombuffer(d[4:], dtype=np.int32).reshape(n, 3)
used, linv = np.unique(LF, return_inverse=True); LF = linv.reshape(-1, 3)
LP = Pw[used]; LC = Cw[used]
LN = np.zeros_like(LP); fn = np.cross(LP[LF[:, 1]] - LP[LF[:, 0]], LP[LF[:, 2]] - LP[LF[:, 0]])
for k in range(3): np.add.at(LN, LF[:, k], fn)
LN /= np.maximum(np.linalg.norm(LN, axis=1, keepdims=True), 1e-12)
LN[np.linalg.norm(LN, axis=1) < 0.5] = (0, 1, 0)   # a vertex whose faces cancel out: give it a valid normal (zero normals make NaN pixels)
print('lod tris', len(LF))

# ---------------------------------------------------------------- GLB
buf = bytearray(); views = []; accs = []
def view(data, target=None):
    while len(buf) % 4: buf.append(0)
    o = len(buf); buf.extend(data); v = {'buffer': 0, 'byteOffset': o, 'byteLength': len(data)}
    if target: v['target'] = target
    views.append(v); return len(views) - 1
def acc(arr, ctype, typ, target=34962, minmax=False):
    arr = np.ascontiguousarray(arr); a = {'bufferView': view(arr.tobytes(), target), 'componentType': ctype, 'count': len(arr), 'type': typ}
    if minmax: a['min'] = arr.min(0).tolist(); a['max'] = arr.max(0).tolist()
    accs.append(a); return len(accs) - 1
a_pos = acc((P * S).astype(np.float32), 5126, 'VEC3', minmax=True); a_nrm = acc(N.astype(np.float32), 5126, 'VEC3'); a_uv = acc(UV.astype(np.float32), 5126, 'VEC2')
a_j = acc(jt, 5121, 'VEC4'); a_w = acc(wt, 5126, 'VEC4'); a_i = acc(F.astype(np.uint32).ravel(), 5125, 'SCALAR', 34963)
l_pos = acc((LP * S).astype(np.float32), 5126, 'VEC3', minmax=True); l_nrm = acc(LN.astype(np.float32), 5126, 'VEC3')
l_col = acc((np.clip(LC, 0, 1) ** 2.2).astype(np.float32), 5126, 'VEC3'); l_i = acc(LF.astype(np.uint16).ravel(), 5123, 'SCALAR', 34963)
ibm = np.zeros((len(names), 4, 4), np.float32)
for nm in names: mm = np.eye(4, dtype=np.float32); mm[:3, 3] = -J[nm][1] * S; ibm[idx[nm]] = mm.T
a_ibm = acc(ibm.reshape(-1, 16), 5126, 'MAT4', target=None)
iv = [view(img_bytes(i)) for i in range(len(SJ['images']))]
nodes = []
for nm in names:
    p, pos = J[nm]; local = pos - (J[p][1] if p else 0); nodes.append({'name': nm, 'translation': (local * S).tolist()})
for nm in names:
    ch = [idx[c] for c in names if J[c][0] == nm]
    if ch: nodes[idx[nm]]['children'] = ch
nb = len(nodes)
nodes += [{'name': 'james', 'mesh': 0, 'skin': 0}, {'name': 'james_lod', 'mesh': 1}, {'name': 'JamesRoot', 'children': [idx['hips'], nb, nb + 1]}]
mat0 = dict(SJ['materials'][0]); mat0['name'] = 'james'
gl = {'asset': {'version': '2.0', 'generator': 'ad-nostra james rig'}, 'scene': 0, 'scenes': [{'nodes': [nb + 2]}], 'nodes': nodes,
      'skins': [{'joints': list(range(nb)), 'inverseBindMatrices': a_ibm, 'skeleton': idx['hips']}],
      'meshes': [{'name': 'james', 'primitives': [{'attributes': {'POSITION': a_pos, 'NORMAL': a_nrm, 'TEXCOORD_0': a_uv, 'JOINTS_0': a_j, 'WEIGHTS_0': a_w}, 'indices': a_i, 'material': 0}]},
                 {'name': 'james_lod', 'primitives': [{'attributes': {'POSITION': l_pos, 'NORMAL': l_nrm, 'COLOR_0': l_col}, 'indices': l_i, 'material': 1}]}],
      'materials': [mat0, {'name': 'james_lod', 'pbrMetallicRoughness': {'metallicFactor': 0.55, 'roughnessFactor': 0.5}}],
      'textures': SJ['textures'], 'samplers': SJ.get('samplers', [{'magFilter': 9729, 'minFilter': 9987}]),
      'images': [{'bufferView': v, 'mimeType': SJ['images'][i]['mimeType']} for i, v in enumerate(iv)],
      'accessors': accs, 'bufferViews': views, 'buffers': [{'byteLength': len(buf)}]}
js = json.dumps(gl, separators=(',', ':')).encode(); js += b' ' * ((4 - len(js) % 4) % 4)
while len(buf) % 4: buf.append(0)
out = struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(buf)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(buf), 0x004E4942) + bytes(buf)
open('james_rigged.glb', 'wb').write(out)
open('james.js', 'w').write('// James Brown: rigged with the Ascendant skeleton, his scythe fixed to his right hand. Embedded so the game runs from a double-click.\nwindow.JAMES_GLB_B64="' + base64.b64encode(out).decode() + '";\n')
print('james.glb', len(out), 'bytes; bones', len(names))
