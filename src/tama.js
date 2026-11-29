// =====================================================================
//  TAMA HAWTHORNE
// =====================================================================
// The daughter of Thomas Hawthorne, from whom she was estranged. Unlike the other allies she starts where you do, at
// level 1 and power level 1, and grows the way you do: levelling up from her kills (to 30), and taking each new
// armour, a power level higher, as soon as her level allows (main.js, applyLegendLevel / growPL). Her progress is kept
// for the realm. She hunts the districts her power level allows, comes to your aid when Remnants go for you, will fight
// at your side if you ask (she isn't a Mascar), takes a seat at the Salt Lantern between hunts, and gets back up in
// Concordia Plaza when she falls. She carries a greatsword like Orion Mascar's, glowing yellow (soldier.js makeWeapon).
// Her model is assets/tama.js (tools/tama/). (Lore: CODEX and TAMA_LINES in data.js.)
//
// main.js hands this file what it needs once, through initTama().
import { TAMA_LINES } from './data.js';

let C = null;
export function initTama(ctx) { C = ctx; }

export function spawnTama() {
  if (!C.soldierReady('tama')) return;   // without her model she simply isn't in the world
  const { G, W, V3, CONC } = C;
  const rig = C.makeSoldier({ model: 'tama', accent: 0xffd84a, weapon: 'greatsword', mats: C.SOLDIER_MATS });
  const t = C.allyBase({ legend: true, id: 'tama', name: 'Tama Hawthorne', title: 'Daughter of Thomas Hawthorne', cls: 'vanguard', level: 1, rig, group: rig.group,
    pos: new V3(CONC.x + C.rand(-6, 6), 0, CONC.z + C.rand(-2, 4)), hp: 190, maxHp: 190, dmg: 7, atkCd: [1.2, 1.6], reach: 2.7, glow: 0xffd84a,
    pron: 'She', poss: 'her', lines: TAMA_LINES, pl: 1, zones: ['reservoir'], respawnT: 45, height: 1.9, idleT: C.rand(8, 20),
    loungeSpot: new V3(-6.5, 0, 60.2), loungeLook: new V3(-4.8, 0, 58.4) });   // a table at the Lantern
  C.loadLegend(t);
  t.group.position.copy(t.pos); W.scene.add(t.group);
  C.allyPlate(t, 'npc'); C.addHitbox(t, 0.9, 2, 0.9, 1);
  G.bots.push(t);
}

export function talkTama(t, text) {
  C.allyDialog(t, 'DAUGHTER OF THOMAS HAWTHORNE', text || C.pick(TAMA_LINES.greet), [
    { label: 'YOUR FATHER', fn: () => talkTama(t, TAMA_LINES.father) },
    { label: 'THE NAME', fn: () => talkTama(t, TAMA_LINES.name) },
    { label: 'THE SWORD', fn: () => talkTama(t, TAMA_LINES.sword) },
    { label: 'STARTING OUT', fn: () => talkTama(t, TAMA_LINES.start) },
  ]);
}
