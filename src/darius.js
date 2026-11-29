// =====================================================================
//  DARIUS ANCIN
// =====================================================================
// Patroller of Ad-Nostra. The former President of the Human Federation of Sol: in 2125 he fought Thomas Hawthorne's
// Terra Imperia from exile on Janira I, in the Janira Proxima system, and reclaimed Earth; in 2127 he helped the Wanderer
// defeat Lord Zark's Catharsis. Out of office, he found that what he loves is public service. (Lore: CODEX and
// DARIUS_LINES in data.js.)
//
// He is power level 6, which takes him as far as the Scorched Veld, and lives the way the Mascars do (main.js, ALLIES): he
// walks the city and hunts the districts his power level allows, comes to your aid when Remnants go for you, levels up
// from his kills, and gets back up in Concordia Plaza when he falls. Between rounds he stands just inside the Salt
// Lantern, on the other side of the door from James Brown. Unlike the others he can't be a companion (noParty): the whole
// city is his beat, so his dialogue has no FIGHT AT MY SIDE.
// His model is assets/darius.js (tools/darius/); he carries a rifle (soldier.js makeWeapon 'gun'; main.js botFight fires it).
//
// main.js hands this file what it needs once, through initDarius().
import { DARIUS_LINES } from './data.js';

let C = null;
export function initDarius(ctx) { C = ctx; }

export function spawnDarius() {
  if (!C.soldierReady('darius')) return;   // without his model he simply isn't in the world
  const { G, W, V3, CONC } = C;
  const rig = C.makeSoldier({ model: 'darius', accent: 0x5fb8ff, weapon: 'gun', mats: C.SOLDIER_MATS });
  const d = C.allyBase({ legend: true, noParty: true, id: 'darius', name: 'Darius Ancin', title: 'Patroller of Ad-Nostra', cls: 'vanguard', level: 15, rig, group: rig.group,
    pos: new V3(CONC.x + C.rand(-6, 6), 0, CONC.z + C.rand(-2, 4)), hp: 1250, maxHp: 1250, dmg: 42, atkCd: [0.85, 1.2], gun: true, glow: 0x5fb8ff,
    pron: 'He', poss: 'his', lines: DARIUS_LINES, pl: 6, zones: ['ashen', 'echo', 'rail'], respawnT: 45, height: 2.0, idleT: C.rand(8, 20),
    loungeSpot: new V3(9.2, 0, 48.4), loungeLook: new V3(0, 0, 45.5) });   // just inside the Lantern, across the door from James
  C.loadLegend(d);
  d.group.position.copy(d.pos); W.scene.add(d.group);
  C.allyPlate(d, 'npc'); C.addHitbox(d, 0.9, 2, 0.9, 1);
  G.bots.push(d);
}

export function talkDarius(d, text) {
  C.allyDialog(d, 'PATROLLER OF AD-NOSTRA', text || C.pick(DARIUS_LINES.greet), [
    { label: 'THE PRESIDENCY', fn: () => talkDarius(d, DARIUS_LINES.president) },
    { label: 'JANIRA I', fn: () => talkDarius(d, DARIUS_LINES.janira) },
    { label: 'THE CATHARSIS', fn: () => talkDarius(d, DARIUS_LINES.catharsis) },
    { label: 'PUBLIC SERVICE', fn: () => talkDarius(d, DARIUS_LINES.service) },
  ]);
}
