# James Brown pipeline

Same steps as `tools/nico/` (the Orion pipeline's `simplify.c` and `load.py`, the dragons' `weld.py` and `write_dragon.py`),
with James's own rig script. Run from this folder.

1. Weld and simplify: `python3 ../dragons/weld.py james_brown_raw.glb in.bin ../orion`, then `./simplify in.bin out.bin 110000`
   (4.9M → 110k triangles, about a minute and a half).
2. `python3 ../dragons/write_dragon.py james_brown_raw.glb out.bin james JAMES_GLB_B64 .` writes the static `james.glb`
   (rename it `james_static.glb`) and `lo.npz`.
3. `python3 rig_james.py lodin`, then `./simplify lodin.bin lod.bin 2600` for the distant copy.
4. `python3 rig_james.py` rigs him with the Ascendant skeleton and writes `james_rigged.glb` + `james.js`
   (copy to `assets/james.glb` and `assets/james.js`).

His joints are measured for this model (standing, facing +Z, the scythe held across his body: right fist low by the hip,
left fist high by the chest; 1 unit is the scythe's tip, and he stands 0.935 units, 1.85 m). Particular to him:
- **The scythe.** The whole weapon lies in one plane in front of him. The shaft is fitted as a line through two stretches
  no hand touches, the blade is everything high and out to his left in that plane, and loose bits left once it is cut out
  (the cords tied round the shaft) go with it. It is weighted entirely to `handR`, and the triangles joining it to his
  body are cut. In the game, `soldier.js` (`grip` in `MODELS.james`) keeps his left fist where it held the shaft in the
  bind pose with a two-bone IK, and his scythe combo (`reapA`, `reapB`, `harvest`) only keys the right arm and the body.
- **The cape** is weighted to the torso by height, with its hem following the legs a little, as Orion's is.
