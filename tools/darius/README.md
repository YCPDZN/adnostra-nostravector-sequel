# Darius Ancin pipeline

Same steps as `tools/james/` (the Orion pipeline's `simplify.c`, the dragons' `weld.py` and `write_dragon.py`), with
Darius's own rig script. Run from this folder.

1. Weld and simplify: `python3 ../dragons/weld.py darius_ancin_raw.glb in.bin ../orion`, then `./simplify in.bin out.bin 110000`
   (4.8M → 110k triangles).
2. `python3 ../dragons/write_dragon.py darius_ancin_raw.glb out.bin darius DARIUS_GLB_B64 .` writes the static `darius.glb`
   (rename it `darius_static.glb`) and `lo.npz`.
3. `python3 rig_darius.py lodin`, then `./simplify lodin.bin lod.bin 2600` for the distant copy.
4. `python3 rig_darius.py` rigs him with the Ascendant skeleton and writes `darius_rigged.glb` + `darius.js`
   (copy to `assets/darius.glb` and `assets/darius.js`).

He stands in an A-pose, facing +Z, the top of his head at 1.0 (1.88 m). His joints are measured for this model. Particular
to him: his fists hang just clear of the thigh armour, and his elbows rest against the vest, so the arm region is held to
the arm (outside the thigh armour's outer face, within reach of the arm bones), and small islands of arm or body left
inside the other are folded into whatever surrounds them. He carries the game's energy blade (`weapon: 'blade'`), not one
from his mesh.
