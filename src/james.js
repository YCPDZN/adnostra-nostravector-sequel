// =====================================================================
//  JAMES BROWN
// =====================================================================
// Pontifex Maximus. Before his death he was a British explorer working for the Human Federation of Sol; Thomas
// Hawthorne raised him from the dead. He has renounced his old Terra Imperia affiliations and now stops at nothing to
// protect Ad-Nostra. He is no relation to Nico Brown or Daniel Brown. (Lore: CODEX and JAMES_LINES in data.js.)
//
// He is power level 3 and lives the way the Mascars do (main.js, ALLIES): he walks the city and hunts the districts his
// power level allows, comes to your aid when Remnants go for you, will fight at your side if you ask, levels up from his
// kills, keeps watch by the Salt Lantern's door, and gets back up in Concordia Plaza when he falls. He is not a Mascar,
// so he can walk with you alongside Orion or Malia. His scythe is part of his own model (assets/james.js, tools/james/):
// it is rigid in his right fist, and soldier.js keeps his left fist on the shaft.
//
// main.js hands this file what it needs once, through initJames().
import { JAMES_LINES } from './data.js';

let C = null;
export function initJames(ctx) { C = ctx; }

export function spawnJames() {
  if (!C.soldierReady('james')) return;   // without his model he simply isn't in the world
  const { G, W, V3, CONC } = C;
  const rig = C.makeSoldier({ model: 'james', accent: 0xff3b6b, weapon: 'scythe', mats: C.SOLDIER_MATS });
  const j = C.allyBase({ legend: true, id: 'james', name: 'James Brown', title: 'Pontifex Maximus', cls: 'vanguard', level: 15, rig, group: rig.group,
    pos: new V3(CONC.x + C.rand(-6, 6), 0, CONC.z + C.rand(-2, 4)), hp: 620, maxHp: 620, dmg: 20, atkCd: [1.0, 1.35], reach: 2.8, glow: 0xff3b6b,
    pron: 'He', poss: 'his', lines: JAMES_LINES, pl: 3, zones: ['reservoir', 'tenements', 'rail'], respawnT: 45, height: 2.0, idleT: C.rand(8, 20),
    loungeSpot: new V3(-9.2, 0, 48.4), loungeLook: new V3(0, 0, 45.5) });   // just inside the Lantern, watching the door
  C.loadLegend(j);
  j.group.position.copy(j.pos); W.scene.add(j.group);
  C.allyPlate(j, 'npc'); C.addHitbox(j, 0.9, 2, 0.9, 1);
  G.bots.push(j);
}

export function talkJames(j, text) {
  C.allyDialog(j, 'PONTIFEX MAXIMUS', text || C.pick(JAMES_LINES.greet), [
    { label: 'HAWTHORNE', fn: () => talkJames(j, JAMES_LINES.hawthorne) },
    { label: 'THE FEDERATION', fn: () => talkJames(j, JAMES_LINES.sol) },
    { label: 'TERRA IMPERIA', fn: () => talkJames(j, JAMES_LINES.imperia) },
    { label: 'AD-NOSTRA', fn: () => talkJames(j, JAMES_LINES.city) },
    { label: 'NICO AND DANIEL', fn: () => talkJames(j, JAMES_LINES.browns) },
  ]);
}
