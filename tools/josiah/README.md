# Josiah Williams II pipeline

Same steps as `tools/james/` (the Orion pipeline's `simplify.c`, the dragons' `weld.py` and `write_dragon.py`), with
Josiah's own rig script. Run from this folder.

1. Weld and simplify: `python3 ../dragons/weld.py josiah_williams_ii_raw.glb in.bin ../orion`, then `./simplify in.bin out.bin 110000`.
2. `python3 ../dragons/write_dragon.py josiah_williams_ii_raw.glb out.bin josiah JOSIAH_GLB_B64 .` writes the static
   `josiah.glb` (rename it `josiah_static.glb`) and `lo.npz`.
3. `python3 rig_josiah.py lodin`, then `./simplify lodin.bin lod.bin 2600` for the distant copy.
4. `python3 rig_josiah.py` writes `josiah_rigged.glb` + `josiah.js` (copy to `assets/josiah.glb` and `assets/josiah.js`).

He stands with his arms at his sides under a hooded cape, about 0.05 forward of the origin, the top of his hood at 1.0
(about 1.8 m). Particular to him:
- **The rifle** hangs muzzle-down from his right fist. It is cut out by position (in front of the right thigh, clear of
  the leg and the cape) and by colour (it is dark grey; the cape's strips beside it are tan), weighted entirely to
  `handR`, and the triangles joining it to his body are cut. The game aims it like Darius's (`weapon: 'gun'`), and
  `MODELS.josiah.ownWeapon` stops soldier.js adding a second one.
- **The cape** (behind him, at his sides, and the strips hanging past his fists, found by colour) is weighted to the
  torso by height, with its hem following the legs a little; the cowl and hood go with the chest, neck and head.
