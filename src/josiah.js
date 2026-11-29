// =====================================================================
//  JOSIAH WILLIAMS II
// =====================================================================
// The Prime Secretary's Chosen. Son of Josiah Williams I, who led British Command in the Third World War and died in 2125
// when Terra Imperia occupied Earth; grandson of Gareth Williams, the clumsy Cabinet Secretary of the 2050s; great-grandson
// of Josiah Richards, Cabinet Secretary 2024-2029 and then Lord Richards of Norwich. He fought alongside the Wanderer's
// crew in 2127, and now dreams of a figure called the Prime Secretary who tells him to gather allies for the next war.
// (Lore: CODEX and JOSIAH_LINES in data.js.)
//
// He is power level 3 and lives the way the Mascars do (main.js, ALLIES): he walks the city and hunts the districts his
// power level allows, comes to your aid when Remnants go for you, will fight at your side if you ask (he isn't a Mascar),
// levels up from his kills, takes a corner of the Salt Lantern between hunts, and gets back up in Concordia Plaza when
// he falls. He fights with a rifle, from range: it is part of his own model (assets/josiah.js, tools/josiah/), rigid in
// his right fist, and soldier.js puts his left hand on its foregrip when he aims.
//
// main.js hands this file what it needs once, through initJosiah().
import { JOSIAH_LINES } from './data.js';

let C = null;
export function initJosiah(ctx) { C = ctx; }

export function spawnJosiah() {
  if (!C.soldierReady('josiah')) return;   // without his model he simply isn't in the world
  const { G, W, V3, CONC } = C;
  const rig = C.makeSoldier({ model: 'josiah', accent: 0xffc76a, weapon: 'gun', mats: C.SOLDIER_MATS });
  const j = C.allyBase({ legend: true, id: 'josiah', name: 'Josiah Williams II', title: 'Prime Secretary\'s Chosen', cls: 'vanguard', level: 15, rig, group: rig.group,
    pos: new V3(CONC.x + C.rand(-6, 6), 0, CONC.z + C.rand(-2, 4)), hp: 600, maxHp: 600, dmg: 19, atkCd: [0.8, 1.15], gun: true, glow: 0xffc76a,
    pron: 'He', poss: 'his', lines: JOSIAH_LINES, pl: 3, zones: ['reservoir', 'tenements', 'rail'], respawnT: 45, height: 2.0, idleT: C.rand(8, 20),
    loungeSpot: new V3(9.0, 0, 62.0), loungeLook: new V3(0, 0, 58) });   // a corner of the Lantern, watching the room
  C.loadLegend(j);
  j.group.position.copy(j.pos); W.scene.add(j.group);
  C.allyPlate(j, 'npc'); C.addHitbox(j, 0.9, 2, 0.9, 1);
  G.bots.push(j);
}

export function talkJosiah(j, text) {
  C.allyDialog(j, 'PRIME SECRETARY\'S CHOSEN', text || C.pick(JOSIAH_LINES.greet), [
    { label: 'YOUR FATHER', fn: () => talkJosiah(j, JOSIAH_LINES.father) },
    { label: 'THE WILLIAMSES', fn: () => talkJosiah(j, JOSIAH_LINES.lineage) },
    { label: 'THE WANDERER\'S CREW', fn: () => talkJosiah(j, JOSIAH_LINES.wanderer) },
    { label: 'THE PRIME SECRETARY', fn: () => talkJosiah(j, JOSIAH_LINES.dreams) },
  ]);
}
