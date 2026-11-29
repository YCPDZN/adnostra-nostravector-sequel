// AD-NOSTRA — world data, lore, quests, classes, chatter.
// Canon timeline:
//   2000  Nico born
//   2030s Nico is frozen cryogenically
//   2069  Orion Mascar born
//   2080–2095  The Third World War (Siege of Harbin; Thomas Hawthorne is Orion's apprentice)
//   2094  Croxian Mascar born in the winter of Kaliningrad, to Orion and Talina Mascar (née Alvarez)
//   2109  Tama Hawthorne born, daughter of Thomas Hawthorne
//   2123  Nico wakes. Afterwards she meets Croxian Mascar, long before he meets Malia de Toro (now Malia Mascar):
//         one night together, and she conceives his son. She marries Daniel Brown
//   2125  Orion Brown is born. Orion Mascar and the Wanderer kill a lion while Nico is in labour, and she names the
//         boy after Orion and after Orion's Belt
//   2125  Croxian serves in Terra Imperia under Thomas Hawthorne; breaks away with the help of a wanderer
//   2125  Darius Ancin, President of the Human Federation of Sol, fights Terra Imperia from exile on Janira I
//         (in the Janira Proxima system), then reclaims Earth
//   2125  Josiah Williams I, who led British Command in the Third World War, dies when Terra Imperia occupies Earth
//   2127  The Catharsis under Lord Zark invades the Milky Way. On Carax, in Sagittarius A*,
//         Croxian and the Wanderer defeat Lord Zark and the Catharsis-turned Thomas Hawthorne; Darius Ancin helps the Wanderer,
//         and Josiah Williams II fights alongside the Wanderer's crew
//   2137  The game — Croxian Mascar is Governor of Ad-Nostra, on the African savannah

// Alignments: shown in the Codex, in the dialogue header and on the target frame.
export const ALIGNMENTS = { orion: 'CHAOTIC GOOD', mascar: 'NEUTRAL GOOD', malia: 'LAWFUL GOOD', nico: 'NEUTRAL GOOD' };

export const CODEX = [
  { title: 'The Year 2137', tag: 'THE WORLD', body: [
    'Ad-Nostra — "to ours" — rises from the golden savannah of the African continent: a city of sandstone towers and glass spires, ringed by acacia and grassland that runs to the edge of the sky.',
    'Ten years have passed since the Catharsis fell at Carax. The war in the stars is over, but its scars reached Earth. A Catharsis beacon-ship lies broken in a crater north of the city, and what it left behind still walks the grasslands.',
    'Ad-Nostra is governed by Croxian Mascar. Its people call themselves the Concord, and the volunteers who defend it are the Ascendants.'
  ]},
  { title: 'The Third World War', tag: '2080 – 2095', body: [
    'For fifteen years the old powers tore at each other in the Third World War. Cities burned from the Baltic to the Pacific.',
    'Orion Mascar fought through it. At his side for much of it was his apprentice, Thomas Hawthorne. The two fought together until the Siege of Harbin, in China. After Harbin, Hawthorne made his own path.',
    'In the winter of 2094, in the frozen city of Kaliningrad, with the war still raging, Orion\'s wife Talina gave birth to a son. They named him Croxian. The war ended the following year.'
  ]},
  { title: 'Orion Mascar', tag: 'BORN 2069 · CHAOTIC GOOD', body: [
    'Born in 2069, Orion Mascar came of age in the Third World War and survived the whole of it. He married Talina Alvarez, and their son Croxian was born in the last winter of the war.',
    'He trained Thomas Hawthorne, and he lived to see what his apprentice became.',
    'In Ad-Nostra his name is tied to one place above all: the Salt Lantern. It was in that cantina that Orion Mascar fought Daniel Brown.',
    'These days he walks the whole savannah with his greatsword, cutting down Remnants, and he will fight beside any Ascendant who asks. When the Remnants swarm someone, he calls them onto himself.'
  ]},
  { title: 'Malia Mascar', tag: 'WIFE OF THE GOVERNOR · LAWFUL GOOD', body: [
    'She was born Malia de Toro. She took the Mascar name when she married the Governor.',
    'The Concord forbids the Governor to leave Ad-Nostra. His wife is under no such order. Malia Mascar goes out to the Scorched Veld, the Echo Plains and the Crater herself, with a short energy blade in one hand and a Concord mending kit within reach of the other.',
    'Ascendants who fight beside her say she closes wounds faster than the Remnants can open them.'
  ]},
  { title: 'Nico Brown', tag: 'BORN 2000 · AWOKE 2123 · NEUTRAL GOOD', body: [
    'Nico was born in the year 2000. Some time in the 2030s she was frozen cryogenically, and she did not wake until 2123, into a world that had forgotten hers.',
    'Not long after she woke, she met Croxian Mascar, long before he met Malia de Toro. They had one night together, and she conceived his son.',
    'She married Daniel Brown, the man Orion Mascar fought in the Salt Lantern.',
    'In 2125 she was in labour with her son when a lion came for her, and Orion Mascar and the Wanderer killed it. She named the boy Orion Brown, for the man who saved them both and for Orion\'s Belt.',
    'She lives in Ad-Nostra now, and she does not sit still. She walks the city and hunts the Remnants in the Dry Reservoir, the Ashfall Tenements and the Sunken Rail Yards with a pair of daggers, and she will fight beside any Ascendant who asks. Between hunts she stops in at the Salt Lantern, to stand by the plaque.'
  ]},
  { title: 'James Brown', tag: 'PONTIFEX MAXIMUS', body: [
    'Before his death, James Brown was a British explorer in the service of the Human Federation of Sol.',
    'Thomas Hawthorne raised him from the dead, and for a time James stood with Terra Imperia. He has since renounced every one of those old affiliations.',
    'He is no relation to Nico Brown, nor to Daniel Brown, whatever the regulars at the Salt Lantern would like to believe.',
    'He carries the title Pontifex Maximus, and a great scythe edged in crimson. He walks the city and hunts the Remnants in the Dry Reservoir, the Ashfall Tenements and the Sunken Rail Yards, and he stops at nothing to protect Ad-Nostra from those who would harm it. He will fight beside any Ascendant who asks.'
  ]},
  { title: 'Darius Ancin', tag: 'PATROLLER OF AD-NOSTRA', body: [
    'Darius Ancin was President of the Human Federation of Sol.',
    'In 2125, with Thomas Hawthorne\'s Terra Imperia holding Earth, he led the Federation from exile on Janira I, in the Janira Proxima system. He fought them from there until he took Earth back.',
    'Two years later the Catharsis came, and Darius helped the Wanderer bring down Lord Zark.',
    'Then he left office. He says he found himself afterwards, doing the thing he had always loved most: public service. Now he walks Ad-Nostra as its Patroller, and hunts the Remnants as far out as the Scorched Veld. He will come to any Ascendant\'s aid, but he walks with no one: the whole city is his beat.'
  ]},
  { title: 'Josiah Williams II', tag: 'PRIME SECRETARY\'S CHOSEN', body: [
    'Josiah Williams II comes from a long line in British service. His great-grandfather Josiah Richards was Cabinet Secretary from 2024 to 2029, and afterwards became Lord Richards of Norwich; the family\'s Josiahs are named for him. His grandfather, Gareth Williams, was Cabinet Secretary in the 2050s, and is remembered in the Civil Service as much for his clumsiness as for anything else.',
    'His father, Josiah Williams I, led British Command in the Third World War. He died in 2125, when Terra Imperia occupied Earth.',
    'In 2127 Josiah fought alongside the Wanderer\'s crew against Lord Zark\'s Catharsis.',
    'Lately he dreams of a figure who calls itself the Prime Secretary, and who tells him, again and again, to gather allies for the next war. He does not yet know what it means. He walks Ad-Nostra with his rifle, hunts the Remnants, and will fight beside any Ascendant who asks. Perhaps that is a start.'
  ]},
  { title: 'Tama Hawthorne', tag: 'BORN 2109 · DAUGHTER OF THOMAS HAWTHORNE', body: [
    'Tama Hawthorne was born in 2109, the daughter of Thomas Hawthorne: Orion Mascar\'s apprentice, the master of Terra Imperia, and at the end a servant of the Catharsis.',
    'She was estranged from her father long before he fell at Carax. She does not talk about him if she can help it.',
    'She has come to Ad-Nostra to make a name that is her own. She is only beginning, as you are: she grows stronger with every Remnant she cuts down, and takes better armour as she earns it. She carries a greatsword like Orion Mascar\'s, its blade burning yellow, and she will fight beside any Ascendant who asks.'
  ]},
  { title: 'The Outer Wards', tag: 'THE CITY', body: [
    'Ad-Nostra did not stop at the old rampart. The city grew outward in every direction until a new wall had to be raised nearly twice as far out, and the districts in between were never properly reclaimed.',
    'East, past the Scorched Veld, the Sunken Rail Yards rust in the grass. West, past the Echo Plains, the Ashfall Tenements still smoulder. South of the Salt Lantern lies the Dry Reservoir, drained in the war, where the Catharsis has taken root in the silt.',
    'The Concord tram runs out to all of them. Walk past a stop once and you can ride to it from anywhere.'
  ]},
  { title: 'The New City', tag: 'THE CITY', body: [
    'Ad-Nostra outgrew its walls a second time. The old rampart came down and its line became the Rampart Ring, a palm boulevard; the new wall stands twice as far out, and the city inside it is four times the size it was.',
    'Beyond the Ring the streets run in a grid all the way to the wall: the glass towers of Northgate, the sandstone blocks of Sunrise Ward and Kopje Heights, and down by the water the whitewashed domes and coral-stone alleys of the Dhow Quarter.',
    'Townsfolk crowd the pavements, the shops keep their awnings out against the sun, and the hover-cars of the Concord sky lanes never stop.'
  ]},
  { title: 'Trades and the Homestead', tag: 'SKILLS', body: [
    'An Ascendant does not only fight. Mining, Woodcutting and Salvage gather what the city needs; Crafting turns it into planks, glass, steel and tools; Construction turns those into building blocks. Each skill runs from level 1 to 99, and 99 is a long road.',
    'The best materials lie furthest from Concordia: sandstone and acacia close by, iron and baobab in the Outer Wards, Carax ore in the Crater, ironwood and crimson crystal out on the Scorched Veld.',
    'Every Ascendant is granted a Homestead plot in the Dhow Quarter, by the sea. What you build there, block by block, is yours.'
  ]},
  { title: 'The Harbour', tag: 'PORT OF AD-NOSTRA', body: [
    'South of the city the land ends at the sea, and the Harbour is cut into the shore: a deep stone basin with a mole on either side of its mouth and a red-and-white lighthouse on the eastern one.',
    'Cargo ships tie up along the north quay below the Port Authority clock tower, the fish market sells the morning catch under its long roof, and the dhows still lie along the west quay as they did before the war.',
    'The ferry Talina crosses the basin all day between the West Pier and the East Pier, and charges nobody. Walk aboard while she is alongside; her rails will keep you on deck until she reaches the other side.'
  ]},
  { title: 'Power Levels', tag: 'SURVIVAL', body: [
    'Every Ascendant has a power level from 0 to 9, set by the armour they wear. Every district and every Remnant has one too.',
    'Meet a Remnant at or below your power level and it is a fair fight. Meet one a level above you and it hits harder and shrugs off your blows. Two or more levels above, marked with a skull, and it will kill you in a few hits while your blade barely scratches it.',
    'Quartermaster Ilse Varn sells Concord armour, one tier at a time, from Recruit Weave up to Carax Plate, forged from the alloy of the planet where Lord Zark fell.'
  ]},
  { title: 'Residents of Ad-Nostra', tag: 'THE CITY', body: [
    'Not every Ascendant keeps the oath forever. Some hang up their armour lights and simply stay: they walk the plaza, drink at the Salt Lantern, and still go out onto the plains when the Remnants come too close.',
    'The Concord calls them Residents. They answer when an old comrade asks them to fight at their side.'
  ]},
  { title: 'Terra Imperia', tag: 'THE FACTION', body: [
    'Terra Imperia was the far-right faction built by Thomas Hawthorne after he broke from his old master. It promised order, strength and a single hand on the wheel of the world.',
    'By 2125, Croxian Mascar was one of its members, serving under the man who had once been his father\'s apprentice.',
    'He did not stay. With the help of a wanderer, Croxian broke away from Terra Imperia. That choice set him on the road to Carax.'
  ]},
  { title: 'The Catharsis', tag: 'THE ENEMY', body: [
    'In 2127 the Catharsis invaded the Milky Way. At its head was Lord Zark.',
    'The Catharsis did not only conquer. It turned people. Those it took became its weapons, their old loyalties burned out and replaced with its own. Thomas Hawthorne was one of them.',
    'Its fleets reached as far as Earth. When the war ended, one of its beacon-ships fell burning onto the savannah north of Ad-Nostra. The Crater it left still glows crimson at night.'
  ]},
  { title: 'Carax', tag: 'SAGITTARIUS A* · 2127', body: [
    'Carax is a planet in orbit around Sagittarius A*, the supermassive black hole at the heart of our galaxy.',
    'It was there, in 2127, that the war against the Catharsis was decided. Croxian Mascar stood with the Wanderer, the same wanderer who had helped him leave Terra Imperia. Together they defeated Lord Zark, and the Catharsis-turned Thomas Hawthorne.',
    'Croxian rarely speaks of Carax. When he does, he speaks of the Wanderer, never of himself.'
  ]},
  { title: 'Croxian Mascar', tag: 'GOVERNOR OF AD-NOSTRA · NEUTRAL GOOD', body: [
    'Born 2094 in Kaliningrad, during the Third World War, to Orion Mascar and Talina Mascar (née Alvarez).',
    'Once a soldier of Terra Imperia. He walked away from it, then helped the Wanderer bring down Lord Zark and the Catharsis-turned Thomas Hawthorne at Carax in 2127.',
    'Today he governs Ad-Nostra from Concordia Plaza on the harbour, beneath a statue raised in his honour against his wishes. He still wears his Carax armour, its seams lit with cyan.'
  ]},
  { title: 'The Salt Lantern', tag: 'CANTINA · AD-NOSTRA', body: [
    'Just south of the Frontier, the old plaza at the heart of the city, stands the Salt Lantern: a whitewashed cantina with a great crystal lantern burning over its door, warm as the savannah at dusk.',
    'It is the oldest place in the city that anyone still drinks in. It is also where Orion Mascar fought Daniel Brown. A plaque marks the spot, and the regulars will happily argue about the rest.',
    'The keeper, Zuri Adeyemi, pours Lantern Ale for any Ascendant with credits. It is said to sharpen the mind.',
    'Behind it, and spilling round to its door, is the Lantern Market: rows of stalls under striped awnings selling fruit, spice, cloth, pottery, salvaged tech and, of course, lanterns, strung on lines over the aisles.'
  ]},
  { title: 'The Remnants', tag: 'THREATS', body: [
    'The Catharsis is defeated. What it left behind is not.',
    'On the Scorched Veld to the east, where the beacon-ship\'s descent set the grass alight, the Hollowed wander: people the Catharsis turned and never released.',
    'On the Echo Plains to the west, its war-drones still hold station around their signal pylons.',
    'And in the Crater to the north, the shards of the beacon have begun to pulse in rhythm. Something of Lord Zark\'s will is gathering itself in the wreck.'
  ]},
  { title: 'Tuldran and Taiman', tag: 'THE DRAGONS · ◆8', body: [
    'Two dragons came down with the beacon-ship\'s escort in 2127 and never went home. When the Catharsis fell at Carax they did not scatter, as the drones did, or wander, as the Hollowed do. They chose ground inside the new rampart and lay down on it, and they have not moved since.',
    'TULDRAN, the Crimson Wing, holds the Roost beyond Kopje Heights in the west: scorched rock, burnt acacias, and the bones of those who tried. TAIMAN, the Dune Sleeper, lies beyond Sunrise Ward in the east, half under the sand he has heaped round him.',
    'Both are sworn to the Catharsis Remnants. The Sworn keep their lairs, and when a Remnant there is threatened, its dragon answers from where it lies: claw and jaw at its head, breath down the ground before it, wing and tail all round it, and bolts for anyone who stays out of reach. The Concord rates both lairs power level 8. Do not go in alone.'
  ]},
  { title: 'Ascendants', tag: 'YOU', body: [
    'Ascendants are citizens of Ad-Nostra who have sworn the Governor\'s Oath to defend the city and its grasslands.',
    'VANGUARDS hold the line in heavy plate. ARCWRIGHTS turn salvaged Catharsis technology into lightning. SHADES move between moments and strike where the Remnants are blind.',
    'Thousands now patrol the savannah. You are the newest of them.'
  ]}
];

export const TIPS = [
  'Croxian Mascar was born in the winter of Kaliningrad in 2094, in the last year of the Third World War.',
  'The Salt Lantern is a sanctuary. Lantern Ale from Zuri Adeyemi grants bonus experience.',
  'Hollowed lose interest if you lead them too far from where they rose.',
  'Shades who strike from Blink deal guaranteed critical damage.',
  'The whole city is a sanctuary, from Concordia Plaza on the harbour out to the wall. Only the old districts and the Frontier beside them are not.',
  'Quartermaster Ilse Varn sells flask charges and weapon tuning. Press 3 to drink a Concord Flask; rest at a Concord Beacon to refill them.',
  'Click to attack, hold for a heavy attack. Hold the right mouse button to block; block just as a blow lands to parry, then strike for a riposte.',
  'Tab locks on to an enemy. Watch for the red glint: that is a Remnant about to strike. Roll (Q) through it.',
  'Thomas Hawthorne was Orion Mascar\'s apprentice before the Siege of Harbin.',
  'Carax orbits Sagittarius A*, the black hole at the heart of the galaxy.',
  'Echo Drones attack from range. Close the distance, or out-range them as an Arcwright.',
  'Your power level comes from your armour. Remnants two levels above you are marked with a skull: they will kill you in a few hits.',
  'Press M for the map of Ad-Nostra. Districts are coloured by how dangerous they are for your power level.',
  'Walk past a Concord tram stop to add it to your network, then ride to it from any other stop.',
  'Ask Orion or Malia Mascar to fight at your side. Orion draws Remnants off you; Malia heals you when you are hurt.',
  'An Ascendant you no longer play can become a Resident of Ad-Nostra from the ASCENDANTS menu. They will live in the city and hunt the plains.',
  'The ferry Talina crosses the Harbour between the West and East Piers. Walk aboard while she is alongside and ride across.',
  'The Lantern Market spreads out behind the Salt Lantern. It is a sanctuary, like the cantina itself.',
  'Ad-Nostra is four times the size it was. Tram stops in Northgate, Sunrise Ward, Kopje Heights and the Harbour save a long walk.',
  'On the map (M), click to switch between the whole city and the old city inside the Rampart Ring.',
  'Press I for your satchel, O for your skills and K to craft. Gather with E at rocks, trees and wrecks; better tools gather faster.',
  'Your Homestead plot is in the Dhow Quarter (tram: Homestead). Press H there to build with the blocks you have made.',
];

export const CLASSES = {
  vanguard: {
    name: 'VANGUARD', role: 'DEFENDER · MELEE', icon: '⛨', color: '#3ee6ff', hex: 0x3ee6ff,
    hp: 170, en: 100, range: 3.6, gcd: 1.0, crit: 0.1, weapon: 'blade',
    desc: 'Heavy plate and heavy blades. Vanguards stand where the line must not break, trading blows that would fell anyone else.',
    abil: [
      { id: 'slam', name: 'Bulwark Slam', icon: '◎', cost: 20, cd: 6, target: false, desc: 'Strike the ground, damaging all enemies within 6m.', dmg: 15, radius: 6 },
      { id: 'judge', name: 'Judgement', icon: '✦', cost: 35, cd: 12, target: true, desc: 'The Governor\'s justice, delivered by hand.', dmg: 50 },
    ]
  },
  arcwright: {
    name: 'ARCWRIGHT', role: 'CHANNELER · RANGED', icon: 'ϟ', color: '#b07bff', hex: 0xb07bff,
    hp: 120, en: 120, range: 24, gcd: 1.0, crit: 0.12, weapon: 'staff',
    desc: 'Engineers who learned to turn the Catharsis\'s own technology against it. Arcwrights strike from afar with salvaged lightning.',
    abil: [
      { id: 'chain', name: 'Chain Surge', icon: '⌁', cost: 25, cd: 7, target: true, desc: 'Lightning leaps from the target to up to 3 nearby enemies.', dmg: 14, jump: 10 },
      { id: 'restore', name: 'Restore Field', icon: '✚', cost: 30, cd: 20, target: false, desc: 'Restore 45% of your maximum health.', heal: 0.45 },
    ]
  },
  shade: {
    name: 'SHADE', role: 'STRIKER · MELEE', icon: '◐', color: '#4dff9a', hex: 0x4dff9a,
    hp: 135, en: 100, range: 3.6, gcd: 0.8, crit: 0.2, weapon: 'daggers',
    desc: 'They move between moments. Shades strike where the Remnants are blind and are gone before the crimson light can find them.',
    abil: [
      { id: 'bleed', name: 'Bleed Mark', icon: '☍', cost: 20, cd: 8, target: true, desc: 'Mark the target: 6 damage, then 8 per second for 6s.', dmg: 6, dot: 8, dur: 6 },
      { id: 'blink', name: 'Blink', icon: '⇝', cost: 20, cd: 12, target: true, desc: 'Step behind the target. Your next attack is a guaranteed critical.', range: 22 },
    ]
  }
};

export const VISORS = ['#3ee6ff', '#e8c46a', '#ff2b4a', '#4dff9a', '#b07bff', '#ffffff'];

export const QUESTS = [
  {
    title: 'The Turned', type: 'hollowed', count: 6, xp: 220, cr: 80, zone: 'The Dry Reservoir (north of the plaza)',
    obj: 'Grant rest to Hollowed in the Dry Reservoir',
    offer: 'Ascendant. Welcome to Ad-Nostra.\n\nTen years ago, on Carax, the Wanderer and I ended Lord Zark. The Catharsis broke with him. But it had already reached Earth, and what it turned does not simply turn back.\n\nJust north of this plaza lies the Dry Reservoir, drained in the war. The Hollowed walk in its silt. They were people once. Grant them rest. Six, to start.',
    active: 'Take the Harbour Road north from the plaza, over the Rampart Ring. The Reservoir\'s broken wall opens to the south. Do not let their faces stop you.',
    done: 'I knew a man the Catharsis turned. I faced him at Carax. There was nothing left of him to save.\n\nYou did right. You have my thanks, and the city\'s.'
  },
  {
    title: 'Silence the Echoes', type: 'drone', count: 6, xp: 380, cr: 120, zone: 'The Ashfall Tenements (west)',
    obj: 'Destroy drones in the Ashfall Tenements',
    offer: 'West of the old city, in the burnt-out Ashfall Tenements, Zark\'s war-drones still circle the ruins, echoing signals to a fleet that no longer exists.\n\nEvery signal draws the Hollowed closer to our streets. Silence them.',
    active: 'Take the Quay Road west, then the streets north to the Causeway. The drones strike from range. Close the distance quickly, or outlast them.',
    done: 'Quiet. Hear that? Wind in the grass, and nothing else.\n\nThat is what we fought for.'
  },
  {
    title: 'Shards of the Beacon', type: 'shard', count: 5, xp: 520, cr: 160, zone: 'The Crater (north)',
    obj: 'Recover beacon shards from the Crater',
    offer: 'When Zark fell, one of his beacon-ships came down north of here. We call the place the Crater.\n\nThe shards of that beacon are warming. Go north and recover five before anything else does. They glow crimson among the rocks, and the Remnants there carry some of their own.\n\nDo not hold them longer than you must.',
    active: 'The Crater lies far to the north, past the Frontier at the heart of the old city. Look for the crimson light and press E to recover a shard.',
    done: 'They are pulsing together. Like a heartbeat.\n\nI felt this once before, on Carax, just before Zark showed himself. Something in that wreck remembers him.'
  },
  {
    title: 'The Last Remnant', type: 'boss', count: 1, xp: 1200, cr: 500, zone: 'The Crater (north)',
    obj: 'Destroy the Remnant of the Catharsis',
    offer: 'A Remnant of the Catharsis has risen in the Crater, built from the beacon\'s shards and whatever of Lord Zark still clings to them.\n\nI would go myself. But the Concord forbids its Governor to leave the city, and they are right.\n\nSo I am asking you. Finish what the Wanderer and I started.',
    active: 'It waits at the heart of the Crater. When the ground beneath you glows red, move. Bring others if you can. Nobody should face the Catharsis alone.',
    done: 'It is done, then. Truly done.\n\nMy father would have liked you, {name}. Come find me at the Salt Lantern some evening, and I will tell you about him.\n\nFrom this day you are a Hero of Ad-Nostra.'
  },
  {
    title: 'Watch of the Concord', type: 'any', count: 10, xp: 400, cr: 150, zone: 'Anywhere on the savannah', repeat: true,
    obj: 'Destroy Remnants of any kind',
    offer: 'The savannah still needs watchers, Hero. The Remnants will not end in a day.\n\nTen of them, any kind, anywhere. The Concord pays its debts.',
    active: 'Ten Remnants. Hollowed or drones, it does not matter. Each one is a night of peace for someone out on the grass.',
    done: 'Well done. Rest a while. Have an ale at the Lantern on me, then come back. There is always more to do.'
  }
];

export const MASCAR_IDLE = [
  'I was born in the snow of Kaliningrad, in the last winter of the war. I have never once missed the cold.',
  'My father fought through the whole of the Third World War. When I was young I thought that made him unbreakable.',
  'Thomas Hawthorne was my father\'s apprentice. Then he was my commander. Then, at Carax, he was the Catharsis. I still do not know which of those men I was fighting.',
  'I wore the colours of Terra Imperia once. I am not proud of it. I am proud that I left.',
  'The Wanderer never asked for anything. Not on Carax, not after. I owe that soul more than a statue.',
  'Go see the Salt Lantern if you have not. My father fought Daniel Brown there. Zuri will tell you it is the best thing that ever happened to her business.',
];

export const ZURI_LINES = {
  greet: 'Welcome to the Salt Lantern, Ascendant. Sit anywhere except the corner table. That one is the Governor\'s.',
  fight: 'Right there, where the plaque is. That is where Orion Mascar fought Daniel Brown.\n\nAsk ten regulars how it started and you will hear ten different stories. Ask them how it ended and they will all go quiet and order another round.',
  gov: 'He comes in some evenings, alone. Sits where his father used to sit and orders one glass that he never finishes.\n\nPeople leave him be. Mostly.',
  aleOk: 'One Lantern Ale. Brewed with savannah honey and something I will not tell you about.\n\n(+20% experience for 10 minutes)',
  aleAgain: 'Another? The first one is still working, Ascendant. I will top it up, and the clock starts over.\n\n(+20% experience for 10 minutes)',
  aleNo: 'Twenty-five credits, Ascendant. The Lantern does not run a tab. Not since the Governor\'s father, anyway.',
};

// The bronze plate set into the floor of the Salt Lantern.
export const PLAQUE = {
  title: 'MEMORIAL PLAQUE',
  name: 'THE SALT LANTERN',
  text: 'HERE, IN THIS ROOM,\nORION MASCAR FOUGHT DANIEL BROWN.\n\nThe Lantern still stands.\n\nRaised by the regulars of the Salt Lantern.',
};

// Orion Mascar, the Governor's father, who walks the whole map and hunts in every zone.
export const ORION_LINES = {
  greet: [
    'Walk with me or step aside, Ascendant. I have a lot of ground to cover, and I like to see all of it.',
    'I spent fifteen years in a war so that people could cross open country without looking over their shoulder. So I cross it.',
    'My son built this city. I just like to make sure it is all still here.',
    'Born in 2069. Still walking. Do not ask me how; I stopped counting the reasons a long time ago.',
  ],
  war: 'The Third World War. 2080 to 2095. I came of age in it and I came out the other side, which is more than most can say.\n\nThomas Hawthorne was my apprentice for much of it. We fought side by side until the Siege of Harbin. After Harbin, he made his own path. I have had a long time to think about where that path led.',
  lantern: 'You have seen the plaque, then. I fought Daniel Brown in that room.\n\nAsk Zuri how it went. She tells it better than I do, and she sells ale while she tells it. The Lantern still stands. That is the part that matters.',
  son: 'Croxian was born in the winter of Kaliningrad, with the war still on. Talina and I named him in a city under siege.\n\nHe wore Terra Imperia\'s colours once, and he walked away from them. Then he went to Carax and came back. Now he governs.\n\nI fought. He builds. I know which of us the city needs more.',
  join: 'Good. I was heading out anyway.\n\nI will take the ones that go for you. If it gets bad, stand behind me. If I fall, I will be back on my feet in Concordia Plaza before long, and I will come and find you.',
  part: 'As you like. The grass is wide and I have ground to cover.\n\nYou know where to find me. Everywhere.',
  full: 'You already have enough blades at your back, Ascendant. Send one of them home and ask me again.',
  family: 'Malia is already out there with you. One Mascar at a time, Ascendant: the city needs the other one watching it.\n\nSend her home if you want me instead. And do not lean on us too hard. We will not always be there.',
  rejoin: 'I am right behind you. Try to keep up.',
  joinSay: ['On your left.', 'Lead on. I will watch your back.', 'Right. Where are we going?'],
  partSay: ['Go well, Ascendant.', 'Watch the horizon.'],
  taunt: ['Over here! You want a fight? Fight me.', 'Leave the Ascendant. I am the one you want.', 'Hold the line! Get behind me!'],
  fallen: ['...not yet.', 'Back to the plaza, then.'],
  back: ['On my feet again. Where are you?', 'That was nothing. I am coming.'],
};

// Malia Mascar, the Governor's wife. She hunts the zones too, and she keeps Ascendants alive.
// Croxian Mascar, very rarely, leaving his dais to stand over his wife with his scythe.
export const CROXIAN_LINES = {
  arrive: ['Step away from her.', 'Not her. Not while I stand.', 'You picked the wrong Mascar to corner.', 'Malia. Behind me.'],
  strike: ['For Carax.', 'Down.', 'Enough.'],
  leave: ['The city is waiting. Be careful out here, Malia.', 'Go carefully. I cannot do this every day.', 'Back to the dais. The Concord will have words with me.'],
  malia: ['I had it in hand, you know.', 'You should not be out here. Thank you.', 'Go back before the Concord notices you left.'],
  fall: ['...Malia...', 'Not... like this.'],
  rise: ['I am all right. Where is she?', 'Father. You did not have to do that. ...Thank you.'],
  fury: ['THAT WAS MY SON.', 'You put my son on the ground. Stand up and face me.', 'I fought a world war. You are nothing.'],
  furyDone: ['...It is done. Somebody carry my son home.', 'Enough. Enough. I am an old man again.'],
  furySeen: ['ORION MASCAR JUST WENT ◆9. I SAW IT. THE WHOLE VELD SHOOK', 'someone took down the Governor and Orion did NOT take it well', 'never seen Orion like that. gold light everywhere. that Remnant is just gone'],
  seen: ['did anyone else just see the GOVERNOR out on the plains??', 'croxian mascar just blinked in with the scythe. i am not ok', 'the Governor himself just turned up for Malia. that scythe is no decoration', 'saw Croxian Mascar fighting. ten seconds. it was over in ten seconds'],
};

export const MALIA_LINES = {
  greet: [
    'Good evening, Ascendant. If you are looking for my husband, he is on his dais. If you are looking for his father, good luck.',
    'Ten years since Carax. The city is quieter than it was. I intend to keep it that way, and quiet does not keep itself.',
    'Walk with me a while, if you like. I prefer to see the plains for myself rather than read reports about them.',
  ],
  city: 'Ad-Nostra was ash and old roads when Croxian came home. Now there is a plaza, a statue, and a cantina that never closes.\n\nPeople think a city is built from stone. It is built from people deciding to stay. Some of them decide to stay for good: the Ascendants who hang up their oath and simply live here. You will see them about.',
  croxian: 'He stands on that dais all day and lets the whole city look at him. Then he sits in the corner of the Lantern and lets no one look at him at all.\n\nThe Concord will not let him leave the city. So I go out for him. I walk the Reservoir, the Tenements and the Rail Yards, and I tell him what I find.',
  orion: 'My father-in-law walks. The plaza, the Reservoir, the Tenements, the Rail Yards, the Crater, and back to the Lantern to stand over that plaque.\n\nHe says he is making sure the city is still here. I think he simply cannot sit still. It runs in the family. Apparently it runs in me too, now.',
  blade: 'This? It is not for show.\n\nThe Governor has guards. The Governor\'s wife has this, and a Concord mending kit. I am better with the second than people expect, and better with the first than they hope.',
  family: 'Orion is already walking with you. One of us at a time; someone has to keep an eye on the city.\n\nSend him home if you would rather have me. And learn to close your own wounds, too. I will not always be close enough.',
  join: 'Then we go together.\n\nKeep your eyes on the Remnants and I will keep mine on you. When you are hurt, I will close the wound. If I go down, I will wake in Concordia Plaza and come straight back to you.',
  part: 'Of course. Go carefully.\n\nI will be out on the plains. Call on me again whenever you need me.',
  full: 'You have a full company already. Send someone home first, and I will come.',
  rejoin: 'I am with you. Mind your footing.',
  joinSay: ['With you.', 'Lead the way. I have you.', 'Let us go and see the plains.'],
  partSay: ['Take care out there.', 'Until the next time.'],
  heal: ['Hold still. There.', 'Not today. Stay with me.', 'Breathe. You are all right.', 'Closed. Back to it.'],
  fallen: ['Croxian will never let me hear the end of this...', 'Back to the plaza...'],
  back: ['I am up. Coming to you now.', 'Concordia again. On my way.'],
};

// Residents: the player's own retired Ascendants, who now live in Ad-Nostra. {self} is the resident, {name} the player.
export const RESIDENT_LINES = {
  greet: [
    'Oh, it is you. I took the same oath you did, once. These days I just live here, and I still go out to the plains when they need me.',
    'I hung up the oath, but I never left Ad-Nostra. The Lantern, the plaza, a bit of hunting on the Veld. It is a good life.',
    'You remind me of myself when I was new. Do not let the Remnant in the Crater hit you twice.',
    'They call us residents. I call it finally having time for an ale.',
  ],
  join: 'For old times\' sake? Gladly. Lead on, {name}.',
  part: 'Back to the quiet life, then. You know where I live.',
  full: 'You have a full company already. Send someone home and I will come.',
  joinSay: ['Like the old days.', 'Right behind you.'],
  partSay: ['Good hunting.', 'See you at the Lantern.'],
};

export const BOT_NAMES = ['Kaelith','Vex_2137','NovaRook','Seraphyn','Draxx','Ilmatar','LastLegion','Quorra','Ashwalker','Brennic','Zyra_Nyx','Holloway','Corvane','Mirelle','OrbitalOtter','Tavik','Severine','Juno_Arc','Kwame_X','Amara','Tendai'];
export const GUILDS = ['Concord Legion','Savannah Watch','Lantern Regulars','Pale Hunters','Dawnbreakers','',''];

export const WORLD_CHAT = [
  'did you know nico brown is from the year 2000? like actually from it',
  'no, james brown is NOT related to nico. or daniel. please stop asking him',
  'the pontifex just took three hollowed off me with one swing of that scythe',
  'darius ancin just helped me carry crates at the harbour. the former PRESIDENT. on patrol',
  'patroller ancin cleared the echo plains road before i even got there',
  'that hooded williams guy keeps asking people if they\'ve heard of a prime secretary. anyone?',
  'is that hawthorne\'s DAUGHTER walking around with a yellow greatsword??',
  'leave tama alone about her dad. she\'s not him',
  'LFG crater remnant, need 2 more',
  'anyone know where the beacon shards spawn? crater right?',
  'first round at the Salt Lantern is on me tonight',
  'WTS tuned blade, pst',
  'echo plains are packed tonight lol',
  'just saw a giraffe walk past the crater like nothing was happening',
  'Mascar never takes off that armour. respect',
  'shade blink into a drone swarm = instant regret',
  'Concord Legion recruiting, all classes, /w Kaelith',
  'hollowed on the veld respawn SO fast',
  'arcwright chain surge is busted (in a good way)',
  'imagine being on Carax for the final fight. at a BLACK HOLE',
  'pro tip: the plaza is a sanctuary, kite them back if you\'re low',
  'did the remnant just one-shot me or am i crazy',
  'o7 to everyone who fought in 2127',
  'died to a hollowed i could have parried. i am fine',
  'anyone else hear the shards humming?? creepy',
  'the sunsets here never get old',
  'there was an argument at the Lantern about Orion vs Daniel Brown again. chairs were thrown',
  'Malia Mascar healed me in the crater mid-fight. didn\'t even stop walking',
  'orion just took aggro off me and cut through four hollowed. at his age',
  'saw orion get dropped by the remnant. he walked back out of the plaza like nothing happened',
  'still can\'t believe the governor used to be Terra Imperia',
];
export const ZONE_CHAT = [
  'drone over here if anyone needs one',
  'careful, lvl 3 hollowed by the burning brush',
  'need help with the big one in the crater',
  'pulling, stand back',
  'gg',
  'lol that crit',
];
export const CANTINA_CHAT = [
  'nico\'s at the plaque again. nobody bother her',
  'the pontifex is standing by the door again. watching it like it owes him money',
  'the patroller has taken the other side of the door. nobody is starting anything tonight',
  'zuri another round please',
  'that\'s the spot. right there. where orion fought daniel brown',
  'who keeps playing that song',
  'the governor\'s table is empty tonight',
  'cheers o7',
];
export const GOV_ANNOUNCE = [
  'The Concord reminds all Ascendants: beacon shards are to be delivered to the Governor\'s Office, not sold.',
  'The Causeway tram will resume service once the Echo Plains are secured.',
  'Ten years since Carax. Ad-Nostra stands. — C. Mascar',
  'Herders are advised to keep livestock away from the Crater rim.',
  'Medical stations in Concordia Plaza are open to all Ascendants, free of charge.',
];
export const LORE_REPLIES = [
  'Mascar and the Wanderer took down Lord Zark on Carax. at Sagittarius A*. absolute legend',
  'he was Terra Imperia once, you know. takes guts to walk away from that',
  'my gran says his dad Orion was born in 2069 and never lost a fight. well. maybe one',
  'governor mascar administered my oath personally',
  'born in kaliningrad in the middle of ww3. no wonder he\'s like that',
];
export const GREET_REPLIES = ['o7', 'hey {name}!', 'welcome to Ad-Nostra {name}', 'yo', 'hi hi', 'o/', 'sawubona!', 'jambo!'];

// ---------------------------------------------------------------- skills, items and recipes
// Skills level 1 to 99 on RuneScape's experience curve (13,034,431 xp for 99).
export const SKILLS = {
  mining: { name: 'Mining', icon: '⛏', col: '#c9a679' },
  woodcutting: { name: 'Woodcutting', icon: '♣', col: '#7fb34a' },
  salvage: { name: 'Salvage', icon: '⚙', col: '#9aa4ae' },
  crafting: { name: 'Crafting', icon: '⚒', col: '#e8c46a' },
  construction: { name: 'Construction', icon: '⌂', col: '#3ee6ff' },
};
// kind: resource | material | tool | block. Tools: { tool: skill, tier }. Blocks: { block: index into BLOCKS }.
export const ITEMS = {
  sandstone: { name: 'Sandstone', icon: '◆', col: '#d8b47a', kind: 'resource', desc: 'Soft, warm stone from the Dry Reservoir.' },
  iron_ore: { name: 'Iron ore', icon: '◆', col: '#b0704a', kind: 'resource', desc: 'Rust-red ore from the Outer Wards.' },
  carax_ore: { name: 'Carax ore', icon: '◆', col: '#5fd8e8', kind: 'resource', desc: 'Ore from the beacon-ship\'s impact, faintly cold.' },
  crimson_crystal: { name: 'Crimson crystal', icon: '✦', col: '#ff3a5a', kind: 'resource', desc: 'Catharsis crystal from the Scorched Veld. It hums.' },
  acacia_log: { name: 'Acacia logs', icon: '▬', col: '#b07a46', kind: 'resource', desc: 'Light, hard savannah wood.' },
  baobab_log: { name: 'Baobab logs', icon: '▬', col: '#9a7a5a', kind: 'resource', desc: 'Thick, soft baobab wood. Planks for days.' },
  ironwood_log: { name: 'Ironwood logs', icon: '▬', col: '#6a3a2e', kind: 'resource', desc: 'Black, dense wood from the burnt Veld.' },
  scrap: { name: 'Scrap metal', icon: '⚙', col: '#9a9a94', kind: 'resource', desc: 'Twisted metal from the ruins. Also dropped by Remnants.' },
  circuitry: { name: 'Circuitry', icon: '⌁', col: '#6dff9a', kind: 'resource', desc: 'Salvaged boards from the Rail Yards.' },
  alloy: { name: 'Catharsis alloy', icon: '⬢', col: '#d04a6a', kind: 'resource', desc: 'Hull alloy from the wreck in the Crater.' },
  plank: { name: 'Planks', icon: '▭', col: '#d8a868', kind: 'material', desc: 'Sawn timber.' },
  glass: { name: 'Glass', icon: '◇', col: '#bfe6ff', kind: 'material', desc: 'Sand-glass, poured in the Concord kilns.' },
  steel_bar: { name: 'Steel bar', icon: '▬', col: '#c8d0d8', kind: 'material', desc: 'Iron and scrap, worked into steel.' },
  lamp_core: { name: 'Lamp core', icon: '✺', col: '#ffd27a', kind: 'material', desc: 'A little Concord light in a glass shell.' },
  carax_plate: { name: 'Carax plate', icon: '⬣', col: '#3ee6ff', kind: 'material', desc: 'The alloy they forge Carax armour from.' },
  pick1: { name: 'Concord pickaxe', icon: '⛏', col: '#b8a07a', kind: 'tool', tool: 'mining', tier: 1, desc: 'Standard issue. It will do.' },
  pick2: { name: 'Steel pickaxe', icon: '⛏', col: '#d8e0e8', kind: 'tool', tool: 'mining', tier: 2, desc: 'Mines a third faster.' },
  pick3: { name: 'Carax pickaxe', icon: '⛏', col: '#3ee6ff', kind: 'tool', tool: 'mining', tier: 3, desc: 'Mines nearly twice as fast.' },
  hatchet1: { name: 'Concord hatchet', icon: '♠', col: '#b8a07a', kind: 'tool', tool: 'woodcutting', tier: 1, desc: 'Standard issue. It will do.' },
  hatchet2: { name: 'Steel hatchet', icon: '♠', col: '#d8e0e8', kind: 'tool', tool: 'woodcutting', tier: 2, desc: 'Chops a third faster.' },
  hatchet3: { name: 'Carax hatchet', icon: '♠', col: '#3ee6ff', kind: 'tool', tool: 'woodcutting', tier: 3, desc: 'Chops nearly twice as fast.' },
  cutter1: { name: 'Salvage cutter', icon: '✂', col: '#b8a07a', kind: 'tool', tool: 'salvage', tier: 1, desc: 'Standard issue. It will do.' },
  cutter2: { name: 'Steel cutter', icon: '✂', col: '#d8e0e8', kind: 'tool', tool: 'salvage', tier: 2, desc: 'Salvages a third faster.' },
  cutter3: { name: 'Carax cutter', icon: '✂', col: '#3ee6ff', kind: 'tool', tool: 'salvage', tier: 3, desc: 'Salvages nearly twice as fast.' },
  block_sandstone: { name: 'Sandstone block', icon: '■', col: '#d8b47a', kind: 'block', block: 1, desc: 'A building block. Press H at your Homestead.' },
  block_timber: { name: 'Timber block', icon: '■', col: '#a8743e', kind: 'block', block: 2, desc: 'A building block. Press H at your Homestead.' },
  block_whitewash: { name: 'Whitewash block', icon: '■', col: '#f0ebe0', kind: 'block', block: 3, desc: 'A building block. Press H at your Homestead.' },
  block_glass: { name: 'Glass block', icon: '■', col: '#9fd8ff', kind: 'block', block: 4, desc: 'See-through. Press H at your Homestead.' },
  block_steel: { name: 'Steel block', icon: '■', col: '#8a949e', kind: 'block', block: 5, desc: 'A building block. Press H at your Homestead.' },
  block_lamp: { name: 'Lamp block', icon: '■', col: '#ffd27a', kind: 'block', block: 6, desc: 'It glows. Press H at your Homestead.' },
  block_carax: { name: 'Carax block', icon: '■', col: '#3ee6ff', kind: 'block', block: 7, desc: 'Lit with Concord cyan. Press H at your Homestead.' },
  block_crystal: { name: 'Crystal block', icon: '■', col: '#ff3a5a', kind: 'block', block: 8, desc: 'Catharsis crystal, tamed. Press H at your Homestead.' },
};
export const RECIPES = [
  { skill: 'crafting', level: 1, xp: 8, in: { acacia_log: 1 }, out: { plank: 2 } },
  { skill: 'crafting', level: 8, xp: 18, in: { sandstone: 2 }, out: { glass: 1 } },
  { skill: 'crafting', level: 15, xp: 32, in: { iron_ore: 1, scrap: 1 }, out: { steel_bar: 1 } },
  { skill: 'crafting', level: 30, xp: 25, in: { baobab_log: 1 }, out: { plank: 5 } },
  { skill: 'crafting', level: 30, xp: 60, in: { circuitry: 1, glass: 1 }, out: { lamp_core: 1 } },
  { skill: 'crafting', level: 55, xp: 140, in: { carax_ore: 2, alloy: 1 }, out: { carax_plate: 1 } },
  { skill: 'crafting', level: 20, xp: 90, in: { steel_bar: 3, plank: 2 }, out: { pick2: 1 } },
  { skill: 'crafting', level: 20, xp: 90, in: { steel_bar: 2, plank: 3 }, out: { hatchet2: 1 } },
  { skill: 'crafting', level: 22, xp: 95, in: { steel_bar: 2, circuitry: 1 }, out: { cutter2: 1 } },
  { skill: 'crafting', level: 60, xp: 400, in: { carax_plate: 3, ironwood_log: 2 }, out: { pick3: 1 } },
  { skill: 'crafting', level: 60, xp: 400, in: { carax_plate: 2, ironwood_log: 3 }, out: { hatchet3: 1 } },
  { skill: 'crafting', level: 62, xp: 420, in: { carax_plate: 2, alloy: 2 }, out: { cutter3: 1 } },
  { skill: 'construction', level: 1, xp: 6, in: { sandstone: 2 }, out: { block_sandstone: 4 } },
  { skill: 'construction', level: 5, xp: 10, in: { plank: 2 }, out: { block_timber: 4 } },
  { skill: 'construction', level: 12, xp: 16, in: { sandstone: 2, plank: 1 }, out: { block_whitewash: 4 } },
  { skill: 'construction', level: 20, xp: 22, in: { glass: 2 }, out: { block_glass: 4 } },
  { skill: 'construction', level: 35, xp: 45, in: { steel_bar: 2 }, out: { block_steel: 4 } },
  { skill: 'construction', level: 45, xp: 70, in: { lamp_core: 1, glass: 1 }, out: { block_lamp: 2 } },
  { skill: 'construction', level: 65, xp: 160, in: { carax_plate: 1 }, out: { block_carax: 4 } },
  { skill: 'construction', level: 85, xp: 300, in: { crimson_crystal: 2 }, out: { block_crystal: 2 } },
];
// What you can gather, and where it grows. (count, where: zone id or 'parks')
export const NODES = {
  sandstone: { skill: 'mining', level: 1, xp: 18, item: 'sandstone', verb: 'Mine', name: 'Sandstone rock', uses: [2, 5], respawn: 14, where: [['reservoir', 12]] },
  iron: { skill: 'mining', level: 20, xp: 40, item: 'iron_ore', verb: 'Mine', name: 'Iron vein', uses: [2, 4], respawn: 22, where: [['tenements', 6], ['rail', 5]] },
  carax: { skill: 'mining', level: 45, xp: 85, item: 'carax_ore', verb: 'Mine', name: 'Carax vein', uses: [1, 3], respawn: 40, where: [['crater', 8]] },
  crystal: { skill: 'mining', level: 75, xp: 160, item: 'crimson_crystal', verb: 'Mine', name: 'Crimson crystal', uses: [1, 2], respawn: 70, where: [['ashen', 6]] },
  acacia: { skill: 'woodcutting', level: 1, xp: 20, item: 'acacia_log', verb: 'Chop', name: 'Acacia tree', uses: [2, 5], respawn: 16, where: [['parks', 2], ['reservoir', 3]] },
  baobab: { skill: 'woodcutting', level: 30, xp: 55, item: 'baobab_log', verb: 'Chop', name: 'Baobab tree', uses: [3, 6], respawn: 35, where: [['echo', 5], ['tenements', 2]] },
  ironwood: { skill: 'woodcutting', level: 60, xp: 110, item: 'ironwood_log', verb: 'Chop', name: 'Ironwood tree', uses: [1, 3], respawn: 55, where: [['ashen', 5]] },
  scrap: { skill: 'salvage', level: 1, xp: 18, item: 'scrap', verb: 'Salvage', name: 'Scrap heap', uses: [2, 5], respawn: 14, where: [['reservoir', 4], ['tenements', 8]] },
  circuit: { skill: 'salvage', level: 25, xp: 48, item: 'circuitry', verb: 'Salvage', name: 'Signal wreck', uses: [2, 4], respawn: 26, where: [['rail', 8]] },
  wreck: { skill: 'salvage', level: 50, xp: 95, item: 'alloy', verb: 'Salvage', name: 'Hull fragment', uses: [1, 3], respawn: 45, where: [['crater', 6]] },
};

// Nico Brown: born 2000, frozen in the 2030s, awake since 2123. Wife of Daniel Brown; mother of Orion Brown (born 2125, Croxian's son).
export const NICO_LINES = {
  greet: [
    'Oh. Hello. You\'re one of the Governor\'s Ascendants, aren\'t you? You all walk the same way.\n\nI\'m Nico. Nico Brown.',
    'I was born in the year 2000, and I still can\'t get used to the sky having traffic in it. Can I help you?',
    'Out on the Rail Yards again today. Someone has to, and I sleep better when I\'ve been.',
  ],
  woke: 'I was born in the year 2000. That\'s not a joke, though everyone laughs.\n\nSome time in the 2030s they froze me. The next thing I knew it was 2123, and everyone I had ever known had been gone for longer than I had been alive.\n\nThe sky was the one thing that hadn\'t changed. I found that very comforting.',
  daniel: 'I married Daniel Brown in this century. The first person in it who made me laugh.\n\nYou\'ve seen the plaque. Orion Mascar fought him in the Salt Lantern. I won\'t tell you how it started, and I won\'t tell you how it ended. Zuri will tell you both anyway, and she\'ll charge you for the ale while she does.',
  son: 'My son is Orion. Orion Brown. He was born in 2125.\n\nHis father is Croxian Mascar. We had one night together, long before he ever met Malia de Toro, before she was Malia Mascar. One night, and then there was Orion.\n\nI was in labour with him when a lion came. Orion Mascar and the Wanderer stood between it and me and killed it. So I named my boy after the man who saved us both, and after Orion\'s Belt: three stars I used to look for in the year 2000, still in the same place when I woke up.',
  join: 'All right. I\'ll come.\n\nI\'m quick and I don\'t stand still, so don\'t wait for me. If I go down I\'ll wake in Concordia Plaza and come and find you.',
  part: 'Go on, then. Be careful.\n\nI\'ll be about. The Lantern, mostly, or out in the Yards.',
  full: 'You\'ve got a full company already. Send someone home and I\'ll come.',
  family: 'You\'ve got a full company already. Send someone home and I\'ll come.',
  rejoin: 'Still here. Lead on.',
  joinSay: ['Right behind you.', 'Let\'s go.', 'Don\'t worry about me. I\'ve survived a century.'],
  partSay: ['Take care out there.', 'Mind the Remnants. And the lions.'],
  fallen: ['Not like this... not again...', 'Back to the plaza, then...'],
  back: ['I\'m up. Coming to you.', 'Concordia again. On my way back.'],
};

// James Brown: Pontifex Maximus. A British explorer for the Human Federation of Sol until his death; raised from the dead by
// Thomas Hawthorne; has renounced Terra Imperia. No relation to Nico Brown or Daniel Brown.
export const JAMES_LINES = {
  greet: [
    'James Brown. Pontifex Maximus.\n\nAnd before you ask: no relation to Nico, and none to Daniel either. It\'s a common enough name where I come from.',
    'One of the Governor\'s Ascendants. Good. Ad-Nostra can\'t have too many people willing to stand in front of it.',
    'Mind the blade. It\'s sharper than it looks, and it looks very sharp.',
  ],
  hawthorne: 'I died. I\'ll spare you the details; I don\'t much care for them myself.\n\nThen Thomas Hawthorne decided I wasn\'t finished, and brought me back. For a while I served him for it, and I called that gratitude.\n\nIt wasn\'t. A debt to a man like Hawthorne isn\'t something you pay. It\'s something you walk away from.',
  sol: 'Before all of that I was an explorer. British, and working for the Human Federation of Sol: surveying, charting, going where the maps ran out and drawing new ones.\n\nI miss it some days. But I\'ve found something worth more to me than an empty map.',
  imperia: 'I stood with Terra Imperia once. I\'ve renounced it, all of it, and I would do it again tomorrow.\n\nThe Governor took that road before I did. There\'s some comfort in the company.',
  city: 'I\'ve been given a second life, and I don\'t intend to waste it.\n\nThis city is the best thing I\'ve seen in either of them. Anyone who comes here to harm it will have to come through me, and I don\'t stop.',
  browns: 'No relation. Truly.\n\nHalf the Lantern has asked whether I\'m Nico\'s long-lost cousin, and the other half asks after Daniel. Brown is a common English name. I\'m sorry to disappoint everyone.',
  join: 'Lead on.\n\nI\'ll keep them off you. If I fall, I\'ll get up again in Concordia Plaza and come and find you. I\'ve had practice at coming back.',
  part: 'As you wish.\n\nI\'ll be out in the Rail Yards, or keeping an eye on the Lantern door. Send word if the city needs me.',
  full: 'You\'ve a full company already. Send someone home and I\'ll come.',
  family: 'You\'ve a full company already. Send someone home and I\'ll come.',
  rejoin: 'Still here. Lead on.',
  joinSay: ['With you.', 'Let them come.', 'The scythe is ready.'],
  partSay: ['Keep the city safe.', 'Watch yourself out there.'],
  fallen: ['Not the first time I\'ve died...', 'Back to the plaza. Again...'],
  back: ['On my feet. Coming to you.', 'Death and I are old acquaintances. On my way back.'],
};

// Darius Ancin: Patroller of Ad-Nostra. Former President of the Human Federation of Sol. In 2125 he fought Thomas Hawthorne's
// Terra Imperia from exile on Janira I (Janira Proxima) and reclaimed Earth; in 2127 he helped the Wanderer defeat Lord Zark's
// Catharsis. After leaving office he found what he loves: public service.
export const DARIUS_LINES = {
  greet: [
    'Darius Ancin, Patroller of Ad-Nostra.\n\nIf you\'re looking for the President, he retired. I walk the streets now. Is everything all right out there?',
    'Ascendant. Anything I can do for you? That\'s the whole job, and I like it better than any job I\'ve had.',
    'I can\'t come along with you, I\'m afraid; the whole city is my beat. But if the Remnants come for you anywhere near me, I\'ll be there.',
    'Keep to the lit roads after dark, and tell me if you see trouble. I\'d rather hear about it early.',
  ],
  president: 'I was President of the Human Federation of Sol. Long years of it.\n\nYou spend that time in rooms, deciding things for people you\'ll never meet. It mattered, and I\'d do it again. But I never felt as useful in all of it as I do on an ordinary afternoon here, helping someone find their way home.',
  janira: 'Twelve years ago, Thomas Hawthorne\'s Terra Imperia held Earth, and I governed from exile. Janira I, in the Janira Proxima system: a long way to sit from home.\n\nWe fought them from there for as long as it took, and then we took Earth back.\n\nI don\'t miss the fighting. I do miss the people who stood with us on Janira.',
  catharsis: 'Two years after we reclaimed Earth, the Catharsis came, with Lord Zark at its head.\n\nI helped the Wanderer bring him down. Helped. I want that word on the record. The Wanderer carried that war, and never asked for anything for it.',
  service: 'People ask why a former President walks a beat.\n\nWhen I left office I had a lot of time to think, and I found that what I\'d loved all along was never the power. It was the service. So now I serve, a street at a time.\n\nI\'ve never been happier, if I\'m honest.',
  // (no join/part lines: he can't be a companion; see noParty in darius.js)
  fallen: ['Officer down...', 'I\'ll be back on the beat...'],
  back: ['Back on my feet. On my way.', 'Back on patrol. Coming to you.'],
};

// Josiah Williams II: Prime Secretary's Chosen. Son of Josiah Williams I (led British Command in WW3; died 2125 when Terra
// Imperia occupied Earth); grandson of the clumsy Gareth Williams (Cabinet Secretary in the 2050s); great-grandson of Josiah
// Richards (Cabinet Secretary 2024-2029, then Lord Richards of Norwich). Fought alongside the Wanderer's crew in 2127. Dreams
// of the Prime Secretary, who tells him to gather allies for the next war; he can't work out what it means.
export const JOSIAH_LINES = {
  greet: [
    'Josiah Williams. The second; my father was the first.\n\nYou\'re one of the Governor\'s Ascendants? Good. I\'ve been looking for people like you. I think.',
    'Ever dreamt the same dream, night after night? No? Lucky you.',
    'Keep your head down out there. The Remnants don\'t care who your family was.',
  ],
  father: 'My father led British Command in the Third World War. Josiah Williams, the first of the name.\n\nHe died in 2125, when Terra Imperia took Earth. I like to think he went down fighting. I\'m told he did.\n\nI carry his name. I try to carry the rest of it, too.',
  lineage: 'We Williamses have been in service a long time.\n\nMy grandfather, Gareth, was Cabinet Secretary in the 2050s. A brilliant man, by all accounts, and the clumsiest one in Whitehall. Family legend says he once set fire to a briefing with his own tea.\n\nAnd his grandfather... no, my great-grandfather. Josiah Richards. Cabinet Secretary from 2024 to 2029, then Lord Richards of Norwich. Every Josiah in the family is named for him.',
  wanderer: 'In 2127 I fought alongside the Wanderer\'s crew, against Lord Zark and the Catharsis.\n\nI wasn\'t the hero of that story. I was one of the people standing next to the hero. That\'s honour enough.',
  dreams: 'I keep dreaming of someone. A figure who calls itself the Prime Secretary.\n\nEvery time, it says the same thing: gather allies for the next war.\n\nWhat next war? Against whom? I\'ve no idea. But it\'s said it so many times now that I\'ve stopped thinking it\'s only a dream.',
  join: 'Allies for the next war. Maybe this is what it meant.\n\nLead on. I\'ll cover you from range. If I go down, I\'ll get up again in Concordia Plaza and come and find you.',
  part: 'Fair enough.\n\nI\'ll be about. Out hunting, or nursing a drink in the Lantern. Come and find me if you want company.',
  full: 'You\'ve a full company already. Make room and I\'ll come.',
  rejoin: 'Still here. Lead on.',
  joinSay: ['With you.', 'Covering you.', 'Allies, then.'],
  partSay: ['Good hunting.', 'Watch yourself.'],
  fallen: ['Not like this...', 'Prime Secretary won\'t be pleased...'],
  back: ['Back up. On my way.', 'On my feet. Coming to you.'],
};

// Tama Hawthorne: daughter of Thomas Hawthorne, from whom she was estranged. Starts at level 1 and power level 1, like the
// player, and grows as she fights. Carries a yellow energy greatsword like Orion's.
export const TAMA_LINES = {
  greet: [
    'Tama. Tama Hawthorne.\n\nYes, that Hawthorne. No, I\'m not him. Can we get past that?',
    'Twenty-eight years old and starting over from scratch. Not how I pictured it. Still, here we are.',
    'New here too? Good. I\'m tired of being the only one who doesn\'t know where anything is.',
    'I\'m not much yet. But I will be.',
  ],
  father: 'Thomas Hawthorne was my father. Orion Mascar\'s apprentice, then the man at the head of Terra Imperia, and at the end... whatever the Catharsis made of him.\n\nWe hadn\'t spoken in years when he died at Carax. I\'d walked away from him, and I never went back.\n\nI don\'t mourn him. I don\'t think. Ask me again some other year.',
  name: 'Everywhere I go, people hear "Hawthorne" and take a step back.\n\nSo I came to Ad-Nostra. The one place where they beat him. If I can make that name mean something here, something good, I can make it mean something anywhere.',
  sword: 'It\'s built like Orion Mascar\'s. I had it made that way on purpose.\n\nHe trained my father, and my father turned on everything he was taught. I thought the blade ought to go back to the side it came from.\n\nI made it yellow, though. The blue is his.',
  start: 'I\'m starting from nothing. No rank, no armour worth the name, no one owing me a favour.\n\nEvery Remnant I put down, I get a bit better. Fight with me and we\'ll both get there faster.',
  join: 'Really? All right. Yes.\n\nLet\'s go. If I go down, I\'ll get up in Concordia Plaza and catch you up.',
  part: 'Fair enough. I\'ll keep training.\n\nCome and find me when you want company. I\'ll be stronger by then.',
  full: 'You\'ve a full company already. Make room and I\'ll come.',
  rejoin: 'Still here. Lead on.',
  joinSay: ['With you.', 'Let\'s see what I\'ve got.', 'Right behind you.'],
  partSay: ['Good hunting.', 'I\'ll be training.'],
  fallen: ['Not... yet...', 'I\'ll be back. Stronger.'],
  back: ['Up again. Coming.', 'On my feet. On my way.'],
};
