import type { CategoryMeta, RumorEdge, ShipLogNode } from '../types/shipLog';

export const CATEGORIES: CategoryMeta[] = [
  { id: 'green', label: 'Orbital Probe Cannon & Eye', baseColor: '#388a5d', hoverColor: '#68ffac', textColor: '#0d2527' },
  { id: 'purple', label: 'Quantum Moon', baseColor: '#4f3a8d', hoverColor: '#9068ff', textColor: '#161c31' },
  { id: 'red', label: 'The Vessel & Nomai Arrival', baseColor: '#b44a4a', hoverColor: '#ff6868', textColor: '#3b1e23' },
  { id: 'orange', label: 'Ash Twin Project', baseColor: '#b4764a', hoverColor: '#ffa768', textColor: '#3e2f31' },
  { id: 'blue', label: 'The Stranger', baseColor: '#1d4a94', hoverColor: '#3280ff', textColor: '#3e2f31' },
  { id: 'grey', label: 'Other Locations', baseColor: '#7f807a', hoverColor: '#e2e4da', textColor: '#1b242b' },
];

export const CATEGORY_MAP: Record<CategoryMeta['id'], CategoryMeta> =
  Object.fromEntries(CATEGORIES.map((cat) => [cat.id, cat])) as Record<CategoryMeta['id'], CategoryMeta>;

export const SHIP_LOG_NODES: ShipLogNode[] = [
  {
    "id": "quantum-moon-0",
    "title": "Quantum Moon",
    "category": "purple",
    "x": 689,
    "y": 320,
    "width": 220,
    "height": 308,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 2,
    "entryCount": 2,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "quantum",
    "entries": [
      "I was able to land on the surface of the Quantum Moon.",
      "I found a dead Nomai in a space suit near the south pole."
    ]
  },
  {
    "id": "orbital-probe-cannon-1",
    "title": "Orbital Probe Cannon",
    "category": "green",
    "x": 2858.9963,
    "y": 1092.9995,
    "width": 220,
    "height": 308,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 2,
    "entryCount": 3,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "cannon",
    "entries": [
      "The broken remains of a Nomai space station in orbit around Giant's Deep. There are three accessways branching off from the central hub area.",
      "The Orbital Probe Cannon was created to find the precise location of the Eye of the universe.",
      "The Nomai pushed the Orbital Probe Cannon above its maximum power setting to create the greatest chance of finding the Eye of the universe."
    ]
  },
  {
    "id": "ash-twin-project-2",
    "title": "Ash Twin Project",
    "category": "orange",
    "x": 1563,
    "y": 1421,
    "width": 220,
    "height": 308,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 2,
    "entryCount": 5,
    "imageUrl": "/assets/TT_TIME_LOOP_DEVICE-e72G7z37.jpg",
    "glyph": "ash-twin",
    "entries": [
      "A hollowed-out chamber inside Ash Twin. The energy cables from the surface are plugged into a protective casing at the center of the planet.",
      "There are eight monoliths with Nomai masks attached. Three of the masks are actively receiving data from the Probe Tracking Module, Giant's Deep, and Timber Hearth respectively.",
      "The Ash Twin Project was designed to use the energy from a supernova (triggered by the Sun Station) to send probe data from the Orbital Probe Cannon 22 minutes into the past.",
      "The Sun Station did not work. Although the Ash Twin Project was theoretically sound, the Nomai were unable to power it.",
      "There is an advanced warp core inside the protective casing at the center of the planet. Removing the core will disable the Ash Twin Project."
    ]
  },
  {
    "id": "the-stranger-3",
    "title": "The Stranger",
    "category": "blue",
    "x": 3406.8025,
    "y": 2121.00003,
    "width": 220,
    "height": 308,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 2,
    "entryCount": 1,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "stranger",
    "entries": [
      "A massive artificial ring world hidden within some sort of cloaking field. It does not appear to be Hearthian or Nomaian in origin."
    ]
  },
  {
    "id": "ruptured-core-4",
    "title": "Ruptured Core",
    "category": "grey",
    "x": 2158.0011999999997,
    "y": 2494.0067,
    "width": 220,
    "height": 308,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 2,
    "entryCount": 4,
    "imageUrl": "/assets/COMET_INTERIOR-TGgTc7Hc.jpg",
    "glyph": "comet",
    "entries": [
      "I found the two missing members of the Nomai shuttle crew near a large ruptured stone that looks like it exploded from the inside.",
      "The Nomai traced the strange energy readings to a spherical stone casing filled with some form of exotic matter.",
      "They determined the exotic matter was both lethal and under extreme pressure. If the stone were to rupture, the exotic matter within would rapidly expand, completely blanketing the solar system almost instantaneously.",
      "One of the Nomai stayed behind to examine the alien matter while the other rushed back to the surface to warn the rest of the Nomai."
    ]
  },
  {
    "id": "the-vessel-5",
    "title": "The Vessel",
    "category": "red",
    "x": 1023,
    "y": 2719,
    "width": 220,
    "height": 308,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 2,
    "entryCount": 6,
    "imageUrl": "/assets/DB_VESSEL-Ufopu0Rk.jpg",
    "glyph": "vessel",
    "entries": [
      "I found the derelict Nomai Vessel deep within Dark Bramble.",
      "The Vessel's warp core is long dead.",
      "I activated a three-sided pillar on the Vessel's bridge that appears to be some sort of input device.",
      "The Nomai tried to call for help, but the Vessel's outgoing message system broke during the crash.",
      "The Vessel can still hear incoming messages from other Nomai vessels. The remaining Nomai clans are regrouping in response to the impending death of the universe.",
      "I found a recording of the original signal the Nomai encountered from the Eye of the universe. The Nomai were worried the signal might disappear, so they warped before they could tell another clan where they were going."
    ]
  },
  {
    "id": "gravity-cannon-6",
    "title": "Gravity Cannon",
    "category": "purple",
    "x": 490,
    "y": 73,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/BH_GRAVITY_CANNON-88jN9dGO.jpg",
    "glyph": "cannon",
    "entries": [
      "A huge cylindrical structure that generates a strong upward gravity field.",
      "I recalled a Nomai shuttle from the Quantum Moon."
    ]
  },
  {
    "id": "tower-of-quantum-trials-7",
    "title": "Tower of Quantum Trials",
    "category": "purple",
    "x": 96,
    "y": 326.75,
    "width": 110,
    "height": 166.5,
    "foWidth": 110,
    "foHeight": 166.5,
    "cardScale": 1,
    "entryCount": 4,
    "imageUrl": "/assets/GD_QUANTUM_TOWER-aD0vOLs9.jpg",
    "glyph": "observatory",
    "entries": [
      "This tower held knowledge a Nomai needed to make his or her first quantum journey.",
      "\"Observing a quantum object; observing an image of a quantum object. These are the same.\"",
      "The Nomai called this the \"Rule of Quantum Imaging.\"",
      "\"Remember, the other quantum shards have other lessons to teach.\""
    ]
  },
  {
    "id": "tower-of-quantum-knowledge-8",
    "title": "Tower of Quantum Knowledge",
    "category": "purple",
    "x": 372,
    "y": 398.75,
    "width": 110,
    "height": 166.5,
    "foWidth": 110,
    "foHeight": 166.5,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/BH_QUANTUM_RESEARCH_TOWER-r9OPRQzM.jpg",
    "glyph": "observatory",
    "entries": [
      "The Nomai built a shrine on the Quantum Moon to aid in the pilgrimage to its sixth location. \"Remember this final rule: To explore the sixth location, the shrine must be on the moon’s north pole.\"",
      "The pilgrimage to the Quantum Moon was a deeply significant journey for the Nomai.",
      "After the two groups of Nomai stranded on Ember Twin and Brittle Hollow were reunited, it became their united goal to find and visit the Quantum Moon."
    ]
  },
  {
    "id": "lunar-lookout-9",
    "title": "Lunar Lookout",
    "category": "grey",
    "x": 3137,
    "y": 427,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 1,
    "imageUrl": "/assets/TM_NORTH_POLE-IDZTcy6a.jpg",
    "glyph": "observatory",
    "entries": [
      "A lookout platform with a spectacular view of the solar system. Esker uses their signalscope here to keep tabs on the other travelers."
    ]
  },
  {
    "id": "esker-s-camp-10",
    "title": "Esker’s Camp",
    "category": "grey",
    "x": 2689,
    "y": 558,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 1,
    "imageUrl": "/assets/TM_ESKER-Cz3a9Sdv.jpg",
    "glyph": "planet",
    "entries": [
      "Esker is growing a crop of trees at their camp. They seemed to be doing ok, but they’ve probably been alone on the moon for too long."
    ]
  },
  {
    "id": "dark-bramble-seed-11",
    "title": "Dark Bramble Seed",
    "category": "grey",
    "x": 3674,
    "y": 621,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/TH_IMPACT_CRATER-6mDnTbCr.jpg",
    "glyph": "planet",
    "entries": [
      "A seed from Dark Bramble crashed here and has already taken root. Tektite wants to use a scout launcher to get a look at what's inside.",
      "My signalscope picks up harmonica music when I aim it at the seed.",
      "I launched my Little Scout into the seed. Somehow the seed is much bigger on the inside."
    ]
  },
  {
    "id": "riebeck-s-camp-12",
    "title": "Riebeck’s Camp",
    "category": "grey",
    "x": 3214,
    "y": 676,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/BH_RIEBECK-hnxg9bM3.jpg",
    "glyph": "planet",
    "entries": [
      "Riebeck has set up camp at the bottom of the Crossroads. Their excitement at being surrounded by so much Nomai history is matched only by their terror of the black hole.",
      "Riebeck is Timber Hearth's only archaeologist. They overcame their fear of space to explore Brittle Hollow's treasure trove of Nomai culture."
    ]
  },
  {
    "id": "quantum-grove-13",
    "title": "Quantum Grove",
    "category": "purple",
    "x": 95,
    "y": 693,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/TH_QUANTUM_SHARD-Dc3tGdrL.jpg",
    "glyph": "quantum",
    "entries": [
      "There is a strange rock shard in this grove that moves when I’m not watching. It emits a signal on the Quantum Fluctuations frequency.",
      "I found a poem written on one of the trees in the grove."
    ]
  },
  {
    "id": "quantum-caves-14",
    "title": "Quantum Caves",
    "category": "purple",
    "x": 419,
    "y": 737,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "quantum",
    "entries": [
      "The Nomai noticed a strange wandering rock that appeared in multiple caves on Ember Twin’s northern hemisphere.",
      "I found a strange rock shard that moves when I’m not watching. It emits a signal on the Quantum Fluctuations frequency."
    ]
  },
  {
    "id": "northern-glacier-15",
    "title": "Northern Glacier",
    "category": "grey",
    "x": 1096,
    "y": 754,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/BH_WARP_RECEIVER-lNyM20ie.jpg",
    "glyph": "planet",
    "entries": [
      "The north pole of Brittle Hollow is covered in snow and ice. There is a uniquely shaped Nomai ruin on the surface.",
      "The Nomai were able to warp here from the White Hole Station. This is where they first recreated warp technology."
    ]
  },
  {
    "id": "eye-signal-locator-16",
    "title": "Eye Signal Locator",
    "category": "green",
    "x": 2930,
    "y": 770,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/TM_EYE_LOCATOR-Wq9IncA0.jpg",
    "glyph": "eye",
    "entries": [
      "A Nomai device created to pinpoint the sources of distant signals.",
      "The Nomai were disappointed by their failure to detect a signal from something called the Eye of the universe."
    ]
  },
  {
    "id": "quantum-moon-locator-17",
    "title": "Quantum Moon Locator",
    "category": "purple",
    "x": 672,
    "y": 792,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/CT_QUANTUM_MOON_LOCATOR-8U5_g_qs.jpg",
    "glyph": "quantum",
    "entries": [
      "A Nomai device created to track the Quantum Moon's location.",
      "The Nomai hypothesized that the Quantum Moon might be a form of macroscopic quantum mechanics.",
      "The Quantum Moon travels to at least five locations, but sometimes the locator can't tell where the moon is."
    ]
  },
  {
    "id": "village-18",
    "title": "Village",
    "category": "grey",
    "x": 2452,
    "y": 872,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/TH_VILLAGE-VoBiOHgy.jpg",
    "glyph": "planet",
    "entries": [
      "The one and only Hearthian village, as well as the main source of explosions on this planet.",
      "The Nomai statue in the observatory opened its eyes and looked at me! I saw strange glowing lights and my own memories flashed before my eyes.",
      "Hal says the statue has never opened its eyes before (despite Hornfels' best efforts)."
    ]
  },
  {
    "id": "southern-observatory-19",
    "title": "Southern Observatory",
    "category": "green",
    "x": 3396,
    "y": 937,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 4,
    "imageUrl": "/assets/BH_OBSERVATORY-H12eXcGv.jpg",
    "glyph": "observatory",
    "entries": [
      "The new, more sensitive locator the Nomai built in this observatory was unable to detect any trace of the Eye's signal.",
      "Based on their knowledge of the Quantum Moon, the Nomai believed the Eye was in a distant orbit around the sun.",
      "The Nomai decided to stop searching for the Eye's signal and instead look for it visually by sending out a deep space probe.",
      "There were concerns that the probability of launching a probe in the correct direction would be absurdly small."
    ]
  },
  {
    "id": "lakebed-cave-20",
    "title": "Lakebed Cave",
    "category": "purple",
    "x": 307,
    "y": 1019,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/CT_LAKEBED_CAVERN-DTni-FxE.jpg",
    "glyph": "quantum",
    "entries": [
      "A Nomai named Coleus was standing on the wandering rock when another Nomai's lantern died. When they relit the lantern, Coleus and the rock were both gone.",
      "To travel with a quantum object, I must stand on the object and cease to observe my surroundings (meaning I must be in complete darkness). Coleus used this quantum rule to escape the cave he was trapped in.",
      "Coleus and Merolae returned to examine the rock. They theorized that when a conscious being is in contact with a quantum object and ceases to observe his or her surroundings, the being can become entangled with that quantum object, and they both move together."
    ]
  },
  {
    "id": "white-hole-station-21",
    "title": "White Hole Station",
    "category": "orange",
    "x": 1094,
    "y": 1106,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 4,
    "imageUrl": "/assets/WHITE_HOLE_STATION-esdUKL5C.jpg",
    "glyph": "ash-twin",
    "entries": [
      "Every Nomai warp tower is tuned to a specific astral body.",
      "To use a tower, you must be standing on the warp platform during the tower's alignment with its corresponding astral body (the alignment happens when the astral body is directly overhead).",
      "The Nomai noticed something strange: Warped objects appeared to arrive at the receiver on Brittle Hollow slightly before they departed the White Hole Station.",
      "This negative time interval between an object arriving and departing was incredibly miniscule (roughly one hundred-thousandth of a second). The Nomai were skeptical if their equipment could even measure time to such a small degree."
    ]
  },
  {
    "id": "high-energy-lab-22",
    "title": "High Energy Lab",
    "category": "orange",
    "x": 1476,
    "y": 1109,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "ash-twin",
    "entries": [
      "The Nomai successfully reproduced the temporal anomaly first observed at the White Hole Station (warped objects appear to arrive before they depart).",
      "The Nomai discovered they could increase the negative time interval between arrival and departure by adding energy to the warp cores.",
      "The Nomai wanted to know if a 22-minute negative time interval was possible. They concluded it would require new technology to produce the necessary energy as well an advanced warp core to handle those energies. Ash Twin was proposed as a location for the project."
    ]
  },
  {
    "id": "feldspar-s-camp-23",
    "title": "Feldspar’s Camp",
    "category": "green",
    "x": 3684,
    "y": 1158,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/DB_FELDSPAR-rD7WVaw7.jpg",
    "glyph": "cannon",
    "entries": [
      "Feldspar is alive! They crashed their ship and is now camping inside a huge anglerfish skeleton.",
      "Feldspar doesn't think my scout tracker is wrong when it says my scout is in two places at once. They have a theory that space doesn’t work the same inside Dark Bramble.",
      "Feldspar doesn't sound overly eager to return to civilization. They've been enjoying the (relative) peace and quiet."
    ]
  },
  {
    "id": "gabbro-s-island-24",
    "title": "Gabbro’s Island",
    "category": "grey",
    "x": 2350.9973,
    "y": 1217.00464,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 4,
    "imageUrl": "/assets/GD_GABBRO_ISLAND-LyzoewfH.jpg",
    "glyph": "planet",
    "entries": [
      "Gabbro is lounging in a hammock near the island’s shore.",
      "Gabbro found a Nomai statue on another island. The statue's eyes started glowing and Gabbro saw their memories flash before their eyes.",
      "Gabbro remembers dying. They saw their memories flash before their eyes, just like the time with the statue.",
      "Gabbro and I seem to be the only ones aware that we're in a time loop."
    ]
  },
  {
    "id": "statue-island-25",
    "title": "Statue Island",
    "category": "orange",
    "x": 1958,
    "y": 1218,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/GD_STATUE_ISLAND-Q1kBDiut.jpg",
    "glyph": "ash-twin",
    "entries": [
      "This island must be where the Nomai created statues like the one in our observatory.",
      "I found a Nomai statue lying on the beach. It looks just like the one in our observatory."
    ]
  },
  {
    "id": "frozen-jellyfish-26",
    "title": "Frozen Jellyfish",
    "category": "green",
    "x": 3957,
    "y": 1269,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/DB_FROZEN_JELLYFISH-Xqe1BDEm.jpg",
    "glyph": "cannon",
    "entries": [
      "Feldspar documented their attempts to eat this enormous jellyfish frozen in the ice. The outside was all rubbery and tough, possibly because it insulates the jellyfish’s insides from getting zapped by electricity.",
      "Feldspar decided to venture into the jellyfish’s interior cavity to see if it tasted any better on the inside.",
      "After tasting the inside of the jellyfish, Feldspar concluded that these jellyfish are only useful for insulation from electricity."
    ]
  },
  {
    "id": "construction-yard-27",
    "title": "Construction Yard",
    "category": "green",
    "x": 3345,
    "y": 1287,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/GD_CONSTRUCTION_YARD-lDU7zD_6.jpg",
    "glyph": "cannon",
    "entries": [
      "This island is where the Nomai built the Orbital Probe Cannon.",
      "For some reason, the Nomai put the Orbital Probe Cannon on indefinite hiatus. The cannon was not asked to fire.",
      "According to a Nomai computer, a long-range probe was recently launched from the Orbital Probe Cannon."
    ]
  },
  {
    "id": "sun-station-28",
    "title": "Sun Station",
    "category": "orange",
    "x": 963,
    "y": 1419,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 4,
    "imageUrl": "/assets/S_SUNSTATION-U8eJn4q9.jpg",
    "glyph": "ash-twin",
    "entries": [
      "The Sun Station was designed to make the sun go supernova.",
      "The Nomai fired the Sun Station but it had no effect on the sun. They concluded that the Sun Station could never cause the sun to go supernova.",
      "After the failure of the Sun Station, the Nomai took a break to investigate the newly arrived comet.",
      "According to a Nomai computer, our sun has reached the end of its natural life cycle."
    ]
  },
  {
    "id": "ash-twin-towers-29",
    "title": "Ash Twin Towers",
    "category": "orange",
    "x": 1221,
    "y": 1421,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/TT_WARP_TOWERS-6FX_fVuS.jpg",
    "glyph": "observatory",
    "entries": [
      "Several large Nomai towers form a ring around Ash Twin's equator.",
      "The White Hole Station was used as a model for these towers, which were built for the Ash Twin Project."
    ]
  },
  {
    "id": "bramble-island-30",
    "title": "Bramble Island",
    "category": "green",
    "x": 3558,
    "y": 1608,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 1,
    "imageUrl": "/assets/GD_BRAMBLE_ISLAND-FlWGg9KQ.jpg",
    "glyph": "cannon",
    "entries": [
      "An island of thorny vines and what appears to be a frozen jellyfish. It looks like Feldspar camped here before heading off to Dark Bramble."
    ]
  },
  {
    "id": "ocean-depths-31",
    "title": "Ocean Depths",
    "category": "green",
    "x": 2940,
    "y": 1619,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "cannon",
    "entries": [
      "The ocean is surprisingly calm beneath the current. Some sort of electrical field surrounds the planet's core.",
      "I passed through the electric barrier and reached the coral forest at the planet's core."
    ]
  },
  {
    "id": "the-sunless-city-32",
    "title": "The Sunless City",
    "category": "grey",
    "x": 814,
    "y": 1731,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/CT_SUNLESS_CITY-UxMm_JWj.jpg",
    "glyph": "planet",
    "entries": [
      "A Nomai city built into the walls of a huge underground cavern. The city is divided vertically into four districts.",
      "The Nomai debated building a Sun Station in order to power the Ash Twin Project. Several Nomai opposed its construction, arguing that failure could result in the destruction of the solar system.",
      "The Nomai traveled to this solar system in pursuit of a signal from something older than the universe itself. They named the source of this signal the \"Eye of the universe.\""
    ]
  },
  {
    "id": "black-hole-forge-33",
    "title": "Black Hole Forge",
    "category": "orange",
    "x": 1354,
    "y": 1772,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 5,
    "imageUrl": "/assets/BH_BLACK_HOLE_FORGE-1SDsy3k-.jpg",
    "glyph": "ash-twin",
    "entries": [
      "A warp tower's alignment point is not its warp receiver. Rather, a warp tower always aligns with the center of its corresponding astral body.",
      "The warp receiver must be located on (or in close orbit around) the relevant astral body.",
      "The Hourglass Twins are so close together they function as a single astral body, with a shared alignment point in between them.",
      "All of the warp towers were being constructed on Ash Twin, while the six warp receivers were being constructed at different locations.",
      "A Nomai named Poke successfully forged an advanced warp core for the Ash Twin Project."
    ]
  },
  {
    "id": "nomai-mines-34",
    "title": "Nomai Mines",
    "category": "orange",
    "x": 1884,
    "y": 1775,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/TH_NOMAI_MINE-w6HKKWJl.jpg",
    "glyph": "ash-twin",
    "entries": [
      "The Nomai mined ore from this site to craft a protective shell designed to physically seal off the central chamber inside Ash Twin.",
      "Once the shell was finished, the Nomai checked to ensure there were no longer any physical entrances or cracks.",
      "The Nomai discovered a species of four-eyed, semi-aquatic lifeforms in the waterways near the mine."
    ]
  },
  {
    "id": "volcanic-testing-site-35",
    "title": "Volcanic Testing Site",
    "category": "orange",
    "x": 2108,
    "y": 1776,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/VM_VOLCANO-Ep2JtedZ.jpg",
    "glyph": "ash-twin",
    "entries": [
      "Ore samples from the Nomai Mines on Timber Hearth were sent to this volcano for durability testing.",
      "The Nomai were trying to craft a (briefly) supernova-proof shell to encase the Ash Twin Project.",
      "Even the smallest crack or opening in the protective shell would destroy everything."
    ]
  },
  {
    "id": "chert-s-camp-36",
    "title": "Chert’s Camp",
    "category": "grey",
    "x": 471,
    "y": 1780,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 5,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "planet",
    "entries": [
      "Chert has set up their astronomy gear on the north pole of Ember Twin.",
      "Chert has spotted an unusually high number of supernovae recently.",
      "All of the stars in the universe are dying, including our sun.",
      "The stars are simply dying from old age. Apparently they're much older than we realized.",
      "Chert has become catatonic in response to our sun's imminent death."
    ]
  },
  {
    "id": "anglerfish-fossil-37",
    "title": "Anglerfish Fossil",
    "category": "red",
    "x": 947,
    "y": 2030,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/CT_ANGLERFISH_FOSSIL-0cWsyA3B.jpg",
    "glyph": "vessel",
    "entries": [
      "Nomai children used to play a game here. One player was the anglerfish and wore a blindfold. The rest of the children (the littlefish) lined up against one wall. When the anglerfish said go, the littlefish had to sneak across to the other side.",
      "The blindfold rule was added because real anglerfish are blind.",
      "The adult Nomai were delighted to see the children incorporate their research into the game's rules."
    ]
  },
  {
    "id": "radio-tower-38",
    "title": "Radio Tower",
    "category": "blue",
    "x": 3248,
    "y": 2046,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 1,
    "imageUrl": "/assets/TH_RADIO_TOWER-6MlAL9QB.jpg",
    "glyph": "observatory",
    "entries": [
      "A radio tower designed to receive photos taken by the deep space satellite. There are several photos of the entire solar system hanging on the walls. Hornfels noticed something strange in one of the photos, but concluded equipment malfunction was the only sensible explanation."
    ]
  },
  {
    "id": "escape-pod-2-39",
    "title": "Escape Pod 2",
    "category": "red",
    "x": 566,
    "y": 2140,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/CT_ESCAPE_POD-4LZSB_jh.jpg",
    "glyph": "vessel",
    "entries": [
      "One of three Nomai escape pods that crashed in our solar system.",
      "All three escape pods were launched from something called the Vessel, which was badly damaged."
    ]
  },
  {
    "id": "reservoir-40",
    "title": "Reservoir",
    "category": "blue",
    "x": 3827.8025,
    "y": 2227.00003,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/IP_ZONE_4-mDxkpzL0.jpg",
    "glyph": "stranger",
    "entries": [
      "An enormous reservoir with wooden piers and buildings on both shores.",
      "I found a room with a burned control interface and a projection that seems to indicate a broken connection between the Stranger and another craft.",
      "I found a projection showing the Stranger's current trajectory and the sun's predicted supernova radius."
    ]
  },
  {
    "id": "the-hanging-city-41",
    "title": "The Hanging City",
    "category": "grey",
    "x": 1351,
    "y": 2246,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 4,
    "imageUrl": "/assets/BH_HANGING_CITY-SM_-fK3j.jpg",
    "glyph": "planet",
    "entries": [
      "A Nomai city suspended beneath Brittle Hollow's northern glacier. The city is divided vertically into four districts.",
      "I found a switch in the Meltwater District that raises and lowers the Black Hole Forge.",
      "The Nomai debated how to obtain the powerful, highly advanced warp core required for the Ash Twin Project.",
      "The Nomai traveled to this solar system in pursuit of a signal from something older than the universe itself. They named the source of this signal the \"Eye of the universe.\""
    ]
  },
  {
    "id": "old-settlement-42",
    "title": "Old Settlement",
    "category": "red",
    "x": 866.967735,
    "y": 2246.002,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 4,
    "imageUrl": "/assets/BH_OLD_SETTLEMENT-lhzrq4d3.jpg",
    "glyph": "vessel",
    "entries": [
      "The Nomai constructed a temporary settlement beneath their crashed escape pod.",
      "The Nomai worked together to recall an eye-shaped signal they encountered while aboard the Vessel.",
      "The signal was somehow older than the universe itself. The Nomai decided to call it the \"Eye of the universe.\"",
      "The Nomai abandoned this settlement over growing concerns about its stability."
    ]
  },
  {
    "id": "gravity-cannon-43",
    "title": "Gravity Cannon",
    "category": "grey",
    "x": 2844.9988000000003,
    "y": 2424.99805,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/CT_GRAVITY_CANNON-Y4Bypljv.jpg",
    "glyph": "cannon",
    "entries": [
      "A huge cylindrical structure that generates a strong upward gravity field.",
      "I recalled a Nomai shuttle from the Interloper."
    ]
  },
  {
    "id": "escape-pod-1-44",
    "title": "Escape Pod 1",
    "category": "red",
    "x": 1082,
    "y": 2430,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/BH_ESCAPE_POD-iuzooeMM.jpg",
    "glyph": "vessel",
    "entries": [
      "One of three Nomai escape pods that crashed in our solar system.",
      "All three escape pods were launched from something called the Vessel, which was badly damaged."
    ]
  },
  {
    "id": "submerged-structure-45",
    "title": "Submerged Structure",
    "category": "blue",
    "x": 3827.8025,
    "y": 2530,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "stranger",
    "entries": [
      "A large metal structure suspended by chains. It can be entered by swimming from below.",
      "There is a sealed vault illuminated by a green fire inside the structure."
    ]
  },
  {
    "id": "frozen-nomai-shuttle-46",
    "title": "Frozen Nomai Shuttle",
    "category": "grey",
    "x": 2565,
    "y": 2570,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 4,
    "imageUrl": "/assets/COMET_SHUTTLE-FAMRpqmh.jpg",
    "glyph": "comet",
    "entries": [
      "I found a Nomai shuttle almost completely encased in ice.",
      "The Nomai landed on the Interloper not long after its arrival in the solar system. The shuttle's equipment heard strange energy readings coming from somewhere beneath the surface.",
      "There were three Nomai aboard the shuttle. One of them stayed behind to keep the shuttle warm while the other two explored the Interloper.",
      "Clary, the Nomai who stayed behind, lost contact with the other two after they descended below the Interloper's surface."
    ]
  },
  {
    "id": "escape-pod-3-47",
    "title": "Escape Pod 3",
    "category": "red",
    "x": 681,
    "y": 2580,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "vessel",
    "entries": [
      "One of three Nomai escape pods that crashed in our solar system.",
      "All three escape pods were launched from something called the Vessel, which was badly damaged.",
      "The survivors from Escape Pod 3 detected two distinct beacons from the Vessel, as if it was in two locations at once."
    ]
  },
  {
    "id": "river-lowlands-48",
    "title": "River Lowlands",
    "category": "blue",
    "x": 4247.1025,
    "y": 2635,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/IP_ZONE_1-HrjANrxB.jpg",
    "glyph": "stranger",
    "entries": [
      "A low-lying region near the entrance to the Stranger. There are wooden buildings along the banks of the river.",
      "I found several ornate metal artifacts inside a workshop surrounded by ghost matter."
    ]
  },
  {
    "id": "hidden-gorge-49",
    "title": "Hidden Gorge",
    "category": "blue",
    "x": 3420,
    "y": 2635,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 1,
    "imageUrl": "/assets/IP_ZONE_3-Hmk7fjbF.jpg",
    "glyph": "stranger",
    "entries": [
      "A narrow gorge along the rightmost branch of the river. There are dwellings built into both cliff faces high above."
    ]
  },
  {
    "id": "abandoned-temple-50",
    "title": "Abandoned Temple",
    "category": "blue",
    "x": 3627.8025,
    "y": 2762,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 4,
    "imageUrl": "/assets/IP_ZONE_3_LAB-PEWCSn2-.jpg",
    "glyph": "stranger",
    "entries": [
      "An abandoned temple marked with the symbol of a burning slide reel. It can be accessed from a passage in the Hidden Gorge.",
      "There is an interface upstairs that can be used to line up symbols in a vertical sequence.",
      "Entering the correct sequence opens the path to a secret room beneath the temple.",
      "I found a slide reel that shows the Stranger's inhabitants removing all of the slide reels from their shelves, scanning each reel with a device, and incinerating specific slides as well as entire reels."
    ]
  },
  {
    "id": "nomai-grave-51",
    "title": "Nomai Grave",
    "category": "red",
    "x": 586,
    "y": 2849,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 4,
    "imageUrl": "/assets/DB_NOMAI_GRAVE-9e8ezQ7E.jpg",
    "glyph": "vessel",
    "entries": [
      "The survivors from Escape Pod 3 followed one of the two Vessel beacons to a small Dark Bramble seed, where they could go no further.",
      "The Nomai could faintly hear the Vessel's beacon from within the seed, but the opening was too small for a single Nomai to fit through, much less an escape pod.",
      "The Vessel's beacon was dying, and would soon be gone completely.",
      "If I launch my scout into the seed, I can take photos of an enormous derelict Nomai ship."
    ]
  },
  {
    "id": "island-tower-52",
    "title": "Island Tower",
    "category": "blue",
    "x": 4046,
    "y": 3005,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/IP_ZONE_2_LIGHTHOUSE-DeHBsPjI.jpg",
    "glyph": "observatory",
    "entries": [
      "A tower that sits atop one of the Cinder Isles. The upper floors can only be reached from a second entrance at the back of the tower.",
      "I found a slide reel that shows the Stranger's inhabitants opening a secret passage in a round room filled with lanterns and murals. The inhabitants are shown filing into three of these rooms throughout the Stranger."
    ]
  },
  {
    "id": "cinder-isles-53",
    "title": "Cinder Isles",
    "category": "blue",
    "x": 3828.0024,
    "y": 3007.9982,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/IP_ZONE_2-87RPbgDU.jpg",
    "glyph": "stranger",
    "entries": [
      "A pair of small rocky islands connected by a village of stilt houses.",
      "I found a large metal symbol inside a burned-out building that closely resembles the Nomai symbol for the Eye of the universe."
    ]
  },
  {
    "id": "shrouded-woodlands-54",
    "title": "Shrouded Woodlands",
    "category": "blue",
    "x": 4314.800499999999,
    "y": 3174.5995000000003,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 3,
    "imageUrl": "/assets/IP_DREAM_ZONE_1-RoShqlEZ.jpg",
    "glyph": "stranger",
    "entries": [
      "A dense forest along the banks of a river.",
      "I heard music coming from a candlelit building across the water.",
      "I found a covered bridge leading into the darkest part of the forest."
    ]
  },
  {
    "id": "endless-canyon-55",
    "title": "Endless Canyon",
    "category": "blue",
    "x": 3348.0981,
    "y": 3174.5995000000003,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 2,
    "imageUrl": "/assets/IP_DREAM_ZONE_3-fTiHpZ9f.jpg",
    "glyph": "stranger",
    "entries": [
      "A massive canyon that stretches into the distance. A candlelit lodge is built into the far cliff face.",
      "I found a mural of a large tree on the bottom floor of the lodge."
    ]
  },
  {
    "id": "starlit-cove-56",
    "title": "Starlit Cove",
    "category": "blue",
    "x": 3828.002,
    "y": 3357,
    "width": 110,
    "height": 154,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 1,
    "entryCount": 4,
    "imageUrl": "/assets/IP_DREAM_ZONE_2-YisNvbNK.jpg",
    "glyph": "stranger",
    "entries": [
      "A secluded village nestled within a cove. A candlelit tower sits atop a nearby island.",
      "The well at the bottom of the village is guarded by a statue that activates an alarm bell when it sees me.",
      "I found the remains of a burned-out building on the outskirts of the village.",
      "I reached the tower's upper floors by projecting a path to a second entrance at the back of the tower."
    ]
  },
  {
    "id": "quantum-shrine-57",
    "title": "Quantum Shrine",
    "category": "purple",
    "x": 616,
    "y": 400.4,
    "width": 88,
    "height": 123.2,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.8,
    "entryCount": 4,
    "imageUrl": "/assets/QM_SHRINE-a2vAXMvn.jpg",
    "glyph": "quantum",
    "entries": [
      "A Nomai shrine that wanders about the Quantum Moon.",
      "\"You have recalled the rule of quantum imaging\" is inscribed next to a mural of a tower on an island.",
      "\"Recall the rule of quantum entanglement\" is inscribed next to a mural of a quantum shard in a cave.",
      "\"Recall the rule of the sixth location\" is inscribed next to a mural of a tower hanging above a black hole."
    ]
  },
  {
    "id": "solanum-s-shuttle-58",
    "title": "Solanum's Shuttle",
    "category": "purple",
    "x": 891,
    "y": 420.4,
    "width": 88,
    "height": 123.2,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.8,
    "entryCount": 2,
    "imageUrl": "/assets/QM_SHUTTLE-OO8r8pEK.jpg",
    "glyph": "comet",
    "entries": [
      "A Nomai named Solanum landed her shuttle at the Quantum Moon's south pole and prepared to make the rest of the journey on foot.",
      "Visitors to the Quantum Moon always arrive at the south pole (for reasons unknown to the Nomai)."
    ]
  },
  {
    "id": "sixth-location-59",
    "title": "Sixth Location",
    "category": "purple",
    "x": 615.9256,
    "y": 533.0057,
    "width": 88,
    "height": 123.2,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.8,
    "entryCount": 6,
    "imageUrl": "/assets/QM_SIXTH_LOCATION-D0vuCc1b.jpg",
    "glyph": "quantum",
    "entries": [
      "I met a living Nomai named Solanum at the south pole!",
      "The Quantum Moon is the Eye of the universe's moon.",
      "At this location, the Quantum Moon becomes a reflection of the Eye itself.",
      "The Eye is likely the source of all macroscopic quantum phenomena in the solar system.",
      "Solanum wonders what would happen if a concious observer were to enter the Eye.",
      "Solanum has a hypothesis that she may not be entirely alive."
    ]
  },
  {
    "id": "control-module-60",
    "title": "Control Module",
    "category": "green",
    "x": 2802.9972,
    "y": 1347.39365,
    "width": 88,
    "height": 123.2,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.8,
    "entryCount": 2,
    "imageUrl": "/assets/OPC_INTACT_MODULE-C8R7kE0s.jpg",
    "glyph": "cannon",
    "entries": [
      "The Control Module (recently) received a request from the Ash Twin Project to launch the probe. The cannon was aligned with a randomly selected probe trajectory.",
      "The probe was successfully launched, but the cannon's structural integrity was compromised in the process. Damage is detected in multiple modules."
    ]
  },
  {
    "id": "probe-tracking-module-61",
    "title": "Probe Tracking Module",
    "category": "green",
    "x": 3040.9976,
    "y": 1344.3937,
    "width": 88,
    "height": 133.20000000000002,
    "foWidth": 110,
    "foHeight": 166.5,
    "cardScale": 0.8,
    "entryCount": 4,
    "imageUrl": "/assets/OPC_SUNKEN_MODULE-j9XPyC0Q.jpg",
    "glyph": "cannon",
    "entries": [
      "The Orbital Probe Cannon has launched millions of probes.",
      "The 9,318,054th probe located a deep space anomaly matching all known criteria for the Eye of the universe.",
      "The statue in the Probe Tracking Module automatically records each probe's trajectory and transmits the data to the Ash Twin Project.",
      "I found Nomai coordinates marking the location of the Eye of the universe."
    ]
  },
  {
    "id": "launch-module-62",
    "title": "Launch Module",
    "category": "green",
    "x": 2921.9973,
    "y": 1349.4046400000002,
    "width": 88,
    "height": 123.2,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.8,
    "entryCount": 3,
    "imageUrl": "/assets/OPC_BROKEN_MODULE-hqCOUM4A.jpg",
    "glyph": "cannon",
    "entries": [
      "The Launch Module is badly damaged, but its projection pool is still intact.",
      "A Nomai named Mallow argued that it wouldn't matter if the cannon's structural integrity was compromised, since they only needed to fire the probe once.",
      "A Nomai named Privet countered that they wouldn't be capable of receiving the probe's data if the Probe Tracking Module was destroyed."
    ]
  },
  {
    "id": "quantum-shard-63",
    "title": "Quantum Shard",
    "category": "purple",
    "x": 327.0309,
    "y": 522.6744999999999,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 3,
    "imageUrl": "/assets/BH_QUANTUM_SHARD-mvx6u8FD.jpg",
    "glyph": "quantum",
    "entries": [
      "A strange rock shard that wanders when no one is watching. The Nomai determined this shard is the reason objects in this grove behave in a quantum manner.",
      "The Nomai hypothesized that this shard is actually a piece of the Quantum Moon.",
      "This shard emits the same signal as the Quantum Moon."
    ]
  },
  {
    "id": "zero-g-cave-64",
    "title": "Zero-G Cave",
    "category": "grey",
    "x": 2542.0065999999997,
    "y": 988.8046999999999,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 2,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "planet",
    "entries": [
      "A cave at the very center of Timber Hearth used by Outer Wilds Ventures to train new astronauts.",
      "I successfully repaired another \"satellite\" for Gossan."
    ]
  },
  {
    "id": "tornado-simulation-65",
    "title": "Tornado Simulation",
    "category": "green",
    "x": 3486.0005,
    "y": 1055.79786,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 2,
    "imageUrl": "/assets/BH_TORNADO_SIMULATION-s5skGWmV.jpg",
    "glyph": "cannon",
    "entries": [
      "Most cyclones on Giant's Deep rotate clockwise. These are the cyclones the Nomai used to send components into orbit.",
      "There also exists a rarer type of cyclone that spins the opposite direction and pushes objects beneath the waters and below the current."
    ]
  },
  {
    "id": "ash-twin-tower-designs-66",
    "title": "Ash Twin Tower Designs",
    "category": "orange",
    "x": 1437,
    "y": 1222.05,
    "width": 66,
    "height": 99.89999999999999,
    "foWidth": 110,
    "foHeight": 166.5,
    "cardScale": 0.6,
    "entryCount": 4,
    "imageUrl": "/assets/CT_WARP_TOWER_MAP-rZxiwbV4.jpg",
    "glyph": "observatory",
    "entries": [
      "Designs for each of the towers on Ash Twin's equator.",
      "Each tower warps to a different planet (although many Nomai were quick to note that the sun is not actually a planet).",
      "Each tower was designed to visually reflect its warp destination.",
      "The towers allowed the Nomai to quickly travel between Ash Twin and all other locations crucial to the Ash Twin Project."
    ]
  },
  {
    "id": "statue-workshop-67",
    "title": "Statue Workshop",
    "category": "orange",
    "x": 1910.973,
    "y": 1336.78068,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 3,
    "imageUrl": "/assets/GD_STATUE_WORKSHOP-1SF2HiR9.jpg",
    "glyph": "ash-twin",
    "entries": [
      "Nomai statues were designed to pair with a single user, record their memories, and send those memories to a storage unit within the Ash Twin Project.",
      "Each storage unit inside the Ash Twin Project was equipped with a mask (the statue’s counterpart), which could then send those stored memories back to the corresponding user.",
      "The statues were designed to only activate once the Ash Twin Project succeeded, or in the event that it failed."
    ]
  },
  {
    "id": "alignment-angle-diagram-68",
    "title": "Alignment Angle Diagram",
    "category": "orange",
    "x": 1449.7,
    "y": 1875.6499999999999,
    "width": 66,
    "height": 99.89999999999999,
    "foWidth": 110,
    "foHeight": 166.5,
    "cardScale": 0.6,
    "entryCount": 4,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "ash-twin",
    "entries": [
      "A diagram depicting the alignment angle between a warp tower and its corresponding astral body.",
      "Warp tower alignment angles are not exact. They only need to be within five degrees of the astral body's center.",
      "This results in slightly longer warp windows that last roughly several seconds.",
      "Anyone stepping onto the warp platform during the active window will be immediately warped."
    ]
  },
  {
    "id": "burned-slide-reel-69",
    "title": "Burned Slide Reel",
    "category": "blue",
    "x": 3903.28,
    "y": 2353.80006,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 2,
    "imageUrl": "/assets/IP_ZONE_4_STORY-OfQP_cgi.jpg",
    "glyph": "stranger",
    "entries": [
      "A slide reel that shows a strange vault being encased in a large metal structure and lowered underwater.",
      "Nearly all of the slides have been burned and cannot be viewed."
    ]
  },
  {
    "id": "mural-panel-3-70",
    "title": "Mural (Panel 3)",
    "category": "red",
    "x": 839.27122,
    "y": 2372.9994,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 1,
    "imageUrl": "/assets/BH_MURAL_3-5R9Xfxv2.jpg",
    "glyph": "vessel",
    "entries": [
      "A mural of three escape pods evacuating the Nomai vessel."
    ]
  },
  {
    "id": "mural-panel-2-71",
    "title": "Mural (Panel 2)",
    "category": "red",
    "x": 760.97122,
    "y": 2372.9994,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 1,
    "imageUrl": "/assets/BH_MURAL_2-FFR_8Zut.jpg",
    "glyph": "vessel",
    "entries": [
      "A mural of Dark Bramble ensnaring the Nomai vessel."
    ]
  },
  {
    "id": "mural-panel-1-72",
    "title": "Mural (Panel 1)",
    "category": "red",
    "x": 680.5743,
    "y": 2372.9994,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 1,
    "imageUrl": "/assets/BH_MURAL_1-rBpXduWk.jpg",
    "glyph": "vessel",
    "entries": [
      "A mural of a Nomai vessel encountering a signal."
    ]
  },
  {
    "id": "damaged-laboratory-73",
    "title": "Damaged Laboratory",
    "category": "blue",
    "x": 3384.9026,
    "y": 2552.5,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 3,
    "imageUrl": "/assets/IP_ZONE_3_ENTRANCE-M9mqMDIu.jpg",
    "glyph": "stranger",
    "entries": [
      "A laboratory with three test chambers. The second chamber is badly damaged and can be entered through a hull breach in the side of the Stranger.",
      "I saw a vision-like recording of someone picking up an artifact and going to sleep in front of a green fire. The rest of the vision was distorted and difficult to make out, but a flame seemed to appear inside the artifact.",
      "I found a slide reel that shows three experiments conducted with three different artifacts. The third experiment appears to have been a success."
    ]
  },
  {
    "id": "subterranean-lake-74",
    "title": "Subterranean Lake",
    "category": "blue",
    "x": 3930.8025,
    "y": 2564.8012000000003,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 2,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "stranger",
    "entries": [
      "I discovered a vast subterranean lake beneath the submerged structure. The sealed vault is resting on the shore of the lake. There are three interfaces, each marked with one of the three symbols from the vault.",
      "I rotated the mechanism in front of the vault, causing it to strain against the chains holding it shut. Moments later rays of green light spilled out of the vault."
    ]
  },
  {
    "id": "sealed-vault-75",
    "title": "Sealed Vault",
    "category": "blue",
    "x": 3849.8025,
    "y": 2664.8012000000003,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 4,
    "imageUrl": "/assets/IP_SARCOPHAGUS-nakw-rCk.jpg",
    "glyph": "stranger",
    "entries": [
      "I met one of the Stranger's inhabitants who was imprisoned within the vault!",
      "The Prisoner showed me a vision revealing the actions they took that resulted in their eternal confinement.",
      "I used the vision torch to share my knowledge of the solar system's history with the Prisoner.",
      "The Prisoner left one final vision for me by the water's edge as a farewell."
    ]
  },
  {
    "id": "slide-burning-room-76",
    "title": "Slide Burning Room",
    "category": "blue",
    "x": 4219.3008,
    "y": 2773.1000000000004,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 2,
    "imageUrl": "/assets/IP_ZONE_1_SECRET-0BPv2Jv4.jpg",
    "glyph": "stranger",
    "entries": [
      "A room full of burned slide reels piled next to a strange device.",
      "I found a hidden slide reel that shows a container marked with a glowing symbol being handed to a shadowy figure. The figure follows a procession of green lights through a forest to a candlelit building, where they carry the container into a secret passage behind a roaring fireplace."
    ]
  },
  {
    "id": "burned-slide-reel-77",
    "title": "Burned Slide Reel",
    "category": "blue",
    "x": 4307.3,
    "y": 2773.4,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 2,
    "imageUrl": "/assets/IP_ZONE_1_STORY-jmtJad4Z.jpg",
    "glyph": "stranger",
    "entries": [
      "A slide reel that shows the origin of the Stranger and its inhabitants.",
      "Several slides have been burned and cannot be viewed."
    ]
  },
  {
    "id": "slide-burning-room-78",
    "title": "Slide Burning Room",
    "category": "blue",
    "x": 3472.4006,
    "y": 2777.5,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 2,
    "imageUrl": "/assets/IP_ZONE_3_SECRET-VEed0WgR.jpg",
    "glyph": "stranger",
    "entries": [
      "A room full of burned slide reels piled next to a strange device.",
      "I found a hidden slide reel that shows a container marked with a glowing symbol being handed to a shadowy figure. The lights are extinguished, and the figure carries the container into a secret passage behind a mural of a large tree."
    ]
  },
  {
    "id": "burned-slide-reel-79",
    "title": "Burned Slide Reel",
    "category": "blue",
    "x": 3385.5,
    "y": 2777.5,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 2,
    "imageUrl": "/assets/IP_ZONE_3_STORY-B_SnSugS.jpg",
    "glyph": "stranger",
    "entries": [
      "A slide reel that shows the Stranger's inhabitants congregating around a strange green fire.",
      "Several slides have been burned and cannot be viewed."
    ]
  },
  {
    "id": "map-projection-3-80",
    "title": "Map Projection 3",
    "category": "blue",
    "x": 3571.4033,
    "y": 2908.5997,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 1,
    "imageUrl": "/assets/IP_MAP_PROJECTION_3-U7gnh-LW.jpg",
    "glyph": "stranger",
    "entries": [
      "A projection that seems to reveal a secret location somewhere within the Stranger."
    ]
  },
  {
    "id": "map-projection-1-81",
    "title": "Map Projection 1",
    "category": "blue",
    "x": 3731.1025,
    "y": 2909.0001,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 1,
    "imageUrl": "/assets/IP_MAP_PROJECTION_1--llYdG84.jpg",
    "glyph": "stranger",
    "entries": [
      "A projection that seems to reveal a secret location somewhere within the Stranger."
    ]
  },
  {
    "id": "map-projection-2-82",
    "title": "Map Projection 2",
    "category": "blue",
    "x": 3650.9028,
    "y": 2909.6000000000004,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 1,
    "imageUrl": "/assets/IP_MAP_PROJECTION_2-ggT1wpn8.jpg",
    "glyph": "stranger",
    "entries": [
      "A projection that seems to reveal a secret location somewhere within the Stranger."
    ]
  },
  {
    "id": "symbol-room-83",
    "title": "Symbol Room",
    "category": "blue",
    "x": 4031.5027,
    "y": 2923.6992,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 3,
    "imageUrl": "data:image/jpeg;base64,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",
    "glyph": "stranger",
    "entries": [
      "A secret room filled with wooden containers marked with different symbols.",
      "Three of the containers are marked with glowing vault seals, but their contents have been burned away.",
      "I opened the container marked with the symbol of a burning slide reel and found a vertical sequence of symbols inside."
    ]
  },
  {
    "id": "slide-burning-room-84",
    "title": "Slide Burning Room",
    "category": "blue",
    "x": 3797.1025,
    "y": 3141.8010000000004,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 2,
    "imageUrl": "/assets/IP_ZONE_2_SECRET-dJ7kH1ep.jpg",
    "glyph": "stranger",
    "entries": [
      "A room full of burned slide reels piled next to a strange device.",
      "I found a hidden slide reel that shows a container marked with a glowing symbol being handed to a shadowy figure. The lights are extinguished, and the figure carries the container down into a dark well."
    ]
  },
  {
    "id": "burned-slide-reel-85",
    "title": "Burned Slide Reel",
    "category": "blue",
    "x": 3883.8,
    "y": 3141.9,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 2,
    "imageUrl": "/assets/IP_ZONE_2_STORY-mIiJarNC.jpg",
    "glyph": "stranger",
    "entries": [
      "A slide reel that shows the Stranger's inhabitants analyzing an anomaly that closely resembles the Nomai symbol for the Eye of the universe.",
      "Several slides have been burned and cannot be viewed."
    ]
  },
  {
    "id": "forbidden-archive-86",
    "title": "Forbidden Archive",
    "category": "blue",
    "x": 4261,
    "y": 3155.7998000000002,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 5,
    "imageUrl": "/assets/IP_DREAM_LIBRARY_1-5wWJjdT3.jpg",
    "glyph": "stranger",
    "entries": [
      "A library full of intact slide reels hidden deep underground.",
      "There is a container marked with one of the vault seals, but its contents have been destroyed.",
      "I found a slide reel that shows the origin of the Stranger and its inhabitants.",
      "Intact slides reveal the sacrifice that was made to build the Stranger.",
      "I found a slide reel that appears to be some sort of error report. It shows one of the Stranger's inhabitants jumping off a raft during a transition between areas and falling below the world."
    ]
  },
  {
    "id": "forbidden-archive-87",
    "title": "Forbidden Archive",
    "category": "blue",
    "x": 3290,
    "y": 3155.8,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 5,
    "imageUrl": "/assets/IP_DREAM_LIBRARY_3-lESCAyAF.jpg",
    "glyph": "stranger",
    "entries": [
      "A library full of intact slide reels hidden deep underground.",
      "There is a container marked with one of the vault seals, but its contents have been destroyed.",
      "I found a slide reel that shows the Stranger's inhabitants congregating around a strange green fire.",
      "Intact slides reveal the creation of a simulated reality modeled after their home moon.",
      "I found a slide reel that appears to be some sort of error report. It shows one of the Stranger's inhabitants dropping their artifact on the ground and walking beyond its projection radius."
    ]
  },
  {
    "id": "forbidden-archive-88",
    "title": "Forbidden Archive",
    "category": "blue",
    "x": 3765,
    "y": 3334.7998000000002,
    "width": 66,
    "height": 92.39999999999999,
    "foWidth": 110,
    "foHeight": 154,
    "cardScale": 0.6,
    "entryCount": 6,
    "imageUrl": "/assets/IP_DREAM_LIBRARY_2-PD70TcOT.jpg",
    "glyph": "stranger",
    "entries": [
      "A library full of intact slide reels hidden deep underground.",
      "There is a container marked with one of the vault seals, but its contents have been destroyed.",
      "I found a slide reel that shows the Stranger's inhabitants analyzing an anomaly that closely resembles the Nomai symbol for the Eye of the universe.",
      "Intact slides reveal the construction and launch of a spacecraft designed to block the Eye's signal.",
      "I found a slide reel that shows two artifacts being lit near a green fire. The first artifact lights after its bearer falls asleep, and the second artifact lights after its bearer dies.",
      "I found a slide reel that appears to be some sort of error report. It shows an alarm bell failing to wake up one of the Stranger's inhabitants."
    ]
  }
];

export const RUMOR_EDGES: RumorEdge[] = [
  {
    "id": "rumor-0",
    "from": "quantum-moon-0",
    "to": "northern-glacier-15",
    "x1": 909,
    "y1": 585.5625,
    "x2": 1096,
    "y2": 775.21875,
    "rumorText": "The Nomai on Brittle Hollow observed a phantom moon that would sometimes appear in the sky."
  },
  {
    "id": "rumor-1",
    "from": "quantum-moon-0",
    "to": "quantum-moon-locator-17",
    "x1": 770.9291139240506,
    "y1": 628,
    "x2": 741.0354430379747,
    "y2": 792,
    "rumorText": "The Nomai on Ember Twin observed a moon that would disappear when no one was watching."
  },
  {
    "id": "rumor-2",
    "from": "orbital-probe-cannon-1",
    "to": "construction-yard-27",
    "x1": 3078.9963,
    "y1": 1276.8601601289038,
    "x2": 3345,
    "y2": 1349.069669935548,
    "rumorText": "The Nomai finished building the final module for the Orbital Probe Cannon and sent it into orbit around Giant’s Deep. I used a Nomai projection pool and saw the interior of a space station in orbit around Giant's Deep. The Nomai built the Orbital Probe Cannon at a Construction Yard on Giant’s Deep."
  },
  {
    "id": "rumor-3",
    "from": "orbital-probe-cannon-1",
    "to": "southern-observatory-19",
    "x1": 3078.9963,
    "y1": 1193.8257484292133,
    "x2": 3396,
    "y2": 1040.5868757853934,
    "rumorText": "The Nomai decided to construct a probe cannon in orbit around Giant’s Deep."
  },
  {
    "id": "rumor-4",
    "from": "orbital-probe-cannon-1",
    "to": "gabbro-s-island-24",
    "x1": 2858.9963,
    "y1": 1256.1834690656644,
    "x2": 2460.9973,
    "y2": 1289.412655467168,
    "rumorText": "Gabbro sees a bright flash in the sky at the start of every loop. Something must be happening in orbit around Giant’s Deep."
  },
  {
    "id": "rumor-5",
    "from": "ash-twin-project-2",
    "to": "nomai-mines-34",
    "x1": 1783,
    "y1": 1689.548872180451,
    "x2": 1884,
    "y2": 1794.7255639097743,
    "rumorText": "The central chamber inside Ash Twin was physically sealed off by an immensely thick protective shell."
  },
  {
    "id": "rumor-6",
    "from": "ash-twin-project-2",
    "to": "high-energy-lab-22",
    "x1": 1616.784061696658,
    "y1": 1421,
    "x2": 1559.1079691516709,
    "y2": 1263,
    "rumorText": "The Nomai planned to construct technology capable of producing a 22-minute negative time interval on Ash Twin."
  },
  {
    "id": "rumor-7",
    "from": "ash-twin-project-2",
    "to": "statue-workshop-67",
    "x1": 1783,
    "y1": 1497.050812442568,
    "x2": 1910.973,
    "y2": 1406.3654362672296,
    "rumorText": "Every memory recorded by a Nomai statue is transmitted to a corresponding storage unit within Ash Twin."
  },
  {
    "id": "rumor-8",
    "from": "ash-twin-project-2",
    "to": "black-hole-forge-33",
    "x1": 1563,
    "y1": 1689.1666666666667,
    "x2": 1464,
    "y2": 1791.9166666666667,
    "rumorText": "An advanced warp core was approved for installation in the central chamber of Ash Twin."
  },
  {
    "id": "rumor-9",
    "from": "ruptured-core-4",
    "to": "frozen-nomai-shuttle-46",
    "x1": 2378.0011999999997,
    "y1": 2647.6921051775175,
    "x2": 2565,
    "y2": 2647.157297411241,
    "rumorText": "The shuttle's equipment heard strange energy readings coming from somewhere beneath the surface. Two of the Nomai located a fissure in the ice on the Interloper’s sunward side. They descended inside to investigate."
  },
  {
    "id": "rumor-10",
    "from": "the-vessel-5",
    "to": "mural-panel-3-70",
    "x1": 1044.52009909198,
    "y1": 2719,
    "x2": 898.815190272406,
    "y2": 2465.3994,
    "rumorText": "The Vessel crashed somewhere in Dark Bramble."
  },
  {
    "id": "rumor-11",
    "from": "the-vessel-5",
    "to": "the-hanging-city-41",
    "x1": 1209.44,
    "y1": 2719,
    "x2": 1367.78,
    "y2": 2400,
    "rumorText": "The Vessel's warp core broke when the ship crashed in Dark Bramble."
  },
  {
    "id": "rumor-12",
    "from": "the-vessel-5",
    "to": "nomai-grave-51",
    "x1": 1023,
    "y1": 2884.849593495935,
    "x2": 696,
    "y2": 2920.0752032520327,
    "rumorText": "I launched my scout into the seed at the Nomai Grave and took photos of an enormous derelict Nomai ship."
  },
  {
    "id": "rumor-13",
    "from": "tower-of-quantum-trials-7",
    "to": "quantum-shard-63",
    "x1": 206,
    "y1": 451.8028985188314,
    "x2": 327.0309,
    "y2": 543.7927608887011,
    "rumorText": "The Nomai detected a Quantum signal coming from somewhere on Giant’s Deep."
  },
  {
    "id": "rumor-14",
    "from": "tower-of-quantum-knowledge-8",
    "to": "gravity-cannon-6",
    "x1": 456.58885542168673,
    "y1": 398.75,
    "x2": 517.6325301204819,
    "y2": 227,
    "rumorText": "A Nomai named Solanum was told to visit the Tower of Quantum Knowledge (on Brittle Hollow's equator) to learn one final rule before embarking on her pilgrimage to the Quantum Moon."
  },
  {
    "id": "rumor-15",
    "from": "lunar-lookout-9",
    "to": "esker-s-camp-10",
    "x1": 3137,
    "y1": 520.0825892857143,
    "x2": 2799,
    "y2": 618.9174107142857,
    "rumorText": "Esker says the Attlerock’s north pole (marked in red on my minimap) is a great spot to listen for the other travelers’ music with a signalscope."
  },
  {
    "id": "rumor-16",
    "from": "esker-s-camp-10",
    "to": "village-18",
    "x1": 2689,
    "y1": 707.8691983122363,
    "x2": 2562,
    "y2": 876.1308016877637,
    "rumorText": "Sounds like Esker is still stationed on the Attlerock. They’ve been there by themself for a while."
  },
  {
    "id": "rumor-17",
    "from": "dark-bramble-seed-11",
    "to": "lunar-lookout-9",
    "x1": 3674,
    "y1": 678.1303538175047,
    "x2": 3247,
    "y2": 523.8696461824953,
    "rumorText": "Esker's signalscope log reports harmonica music coming from somewhere on Timber Hearth. They claim it sounds just like Feldspar's harmonica, but Feldspar disappeared in space ages ago."
  },
  {
    "id": "rumor-18",
    "from": "riebeck-s-camp-12",
    "to": "eye-signal-locator-16",
    "x1": 3214,
    "y1": 771.2042253521126,
    "x2": 3040,
    "y2": 828.7957746478874,
    "rumorText": "Riebeck headed to Brittle Hollow to investigate something the Nomai were doing at the south pole."
  },
  {
    "id": "rumor-19",
    "from": "quantum-grove-13",
    "to": "quantum-shard-63",
    "x1": 205,
    "y1": 717.3320235260621,
    "x2": 327.0309,
    "y2": 600.4752858843626,
    "rumorText": "The Nomai detected a quantum signal coming from somewhere on Timber Hearth."
  },
  {
    "id": "rumor-20",
    "from": "quantum-caves-14",
    "to": "quantum-shard-63",
    "x1": 438.1994786344138,
    "y1": 737,
    "x2": 381.51121281935167,
    "y2": 615.0745,
    "rumorText": "The Nomai detected a quantum signal coming from somewhere on the Hourglass Twins."
  },
  {
    "id": "rumor-21",
    "from": "eye-signal-locator-16",
    "to": "village-18",
    "x1": 2930,
    "y1": 858.7364016736402,
    "x2": 2562,
    "y2": 937.2635983263598,
    "rumorText": "I hear there are Nomai ruins somewhere on the Attlerock. No one knows what they are or why they were built. The Nomai text in the observatory talks about calibrating some sort of device on the Attlerock."
  },
  {
    "id": "rumor-22",
    "from": "southern-observatory-19",
    "to": "eye-signal-locator-16",
    "x1": 3396,
    "y1": 994.2896995708154,
    "x2": 3040,
    "y2": 866.7103004291846,
    "rumorText": "The Nomai decided to build a larger, more sophisticated Eye signal locator on Brittle Hollow's south pole."
  },
  {
    "id": "rumor-23",
    "from": "southern-observatory-19",
    "to": "construction-yard-27",
    "x1": 3439.78,
    "y1": 1091,
    "x2": 3411.22,
    "y2": 1287,
    "rumorText": "There are two paths beneath Brittle Hollow's surface that lead to the observatory. One starts at the gravity cannon, and the other starts at the Tower of Quantum Knowledge."
  },
  {
    "id": "rumor-24",
    "from": "southern-observatory-19",
    "to": "riebeck-s-camp-12",
    "x1": 3397.3065134099616,
    "y1": 937,
    "x2": 3322.6934865900384,
    "y2": 830,
    "rumorText": "Riebeck says you can't get into the observatory from the surface (they tried), but there's probably a path to it beneath the crust somewhere."
  },
  {
    "id": "rumor-25",
    "from": "lakebed-cave-20",
    "to": "quantum-caves-14",
    "x1": 392.58156028368796,
    "y1": 1019,
    "x2": 443.41843971631204,
    "y2": 891,
    "rumorText": "The wandering rock was first spotted in a cave at the bottom of the dry lakebed at Ember Twin’s north pole. A Nomai named Coleus mysteriously vanished from a cave at the bottom of the dry lakebed at Ember Twin’s north pole."
  },
  {
    "id": "rumor-26",
    "from": "white-hole-station-21",
    "to": "northern-glacier-15",
    "x1": 1149.4375,
    "y1": 1106,
    "x2": 1150.5625,
    "y2": 908,
    "rumorText": "There is a White Hole Station on the other side of Brittle Hollow's black hole. Several Nomai returned to the station to investigate an equipment reading that appeared to violate causality."
  },
  {
    "id": "rumor-27",
    "from": "white-hole-station-21",
    "to": "high-energy-lab-22",
    "x1": 1204,
    "y1": 1183.431937172775,
    "x2": 1476,
    "y2": 1185.568062827225,
    "rumorText": "The experiments at the High Energy Lab were based on extraordinary findings from the White Hole Station. The negative time interval measured at the White Hole Station was further investigated at the High Energy Lab (in the canyon at Ember Twin’s equator)."
  },
  {
    "id": "rumor-28",
    "from": "white-hole-station-21",
    "to": "ash-twin-towers-29",
    "x1": 1180.0444444444445,
    "y1": 1260,
    "x2": 1244.9555555555555,
    "y2": 1421,
    "rumorText": "The towers on Ash Twin were modeled after the White Hole Station."
  },
  {
    "id": "rumor-29",
    "from": "feldspar-s-camp-23",
    "to": "bramble-island-30",
    "x1": 3717.44,
    "y1": 1312,
    "x2": 3634.56,
    "y2": 1608,
    "rumorText": "Feldspar headed off to Dark Bramble after reaching the core of Giant's Deep."
  },
  {
    "id": "rumor-30",
    "from": "feldspar-s-camp-23",
    "to": "dark-bramble-seed-11",
    "x1": 3737.5661080074487,
    "y1": 1158,
    "x2": 3730.4338919925513,
    "y2": 775,
    "rumorText": "When I launch my scout into the seed that crashed on Timber Hearth, it ends up in a much bigger space filled with fog and thorny vines."
  },
  {
    "id": "rumor-31",
    "from": "gabbro-s-island-24",
    "to": "village-18",
    "x1": 2428.5396284162207,
    "y1": 1217.00464,
    "x2": 2484.4576715837793,
    "y2": 1026,
    "rumorText": "Hal says Gabbro went back to Giant’s Deep to try to learn more about the Nomai statue in the observatory."
  },
  {
    "id": "rumor-32",
    "from": "statue-island-25",
    "to": "gabbro-s-island-24",
    "x1": 2068,
    "y1": 1294.8606992974253,
    "x2": 2350.9973,
    "y2": 1294.1439407025748,
    "rumorText": "One of the islands on Giant’s Deep has a Nomai statue on the beach just like the one Gabbro brought back to Timber Hearth. Statue Island (as Gabbro calls it) is the one with two islands connected by a natural rock arch."
  },
  {
    "id": "rumor-33",
    "from": "frozen-jellyfish-26",
    "to": "feldspar-s-camp-23",
    "x1": 3957,
    "y1": 1323.6373626373627,
    "x2": 3794,
    "y2": 1257.3626373626373,
    "rumorText": "Feldspar hinted that a secret to reaching the core of Giant's Deep lies at the end of the hollow vine they crashed their ship into. To find Feldspar's ship, I'll want to go to the tail end of the anglerfish skeleton and look for a flickering light in the fog."
  },
  {
    "id": "rumor-34",
    "from": "sun-station-28",
    "to": "the-sunless-city-32",
    "x1": 981.2275641025641,
    "y1": 1573,
    "x2": 905.7724358974359,
    "y2": 1731,
    "rumorText": "There is a way to safely travel to the Sun Station from Ash Twin. The Nomai debated building a Sun Station in order to power the Ash Twin Project."
  },
  {
    "id": "rumor-35",
    "from": "sun-station-28",
    "to": "ash-twin-towers-29",
    "x1": 1073,
    "y1": 1496.4263565891472,
    "x2": 1221,
    "y2": 1497.5736434108528,
    "rumorText": "The Nomai built something called the Sun Station, but not everyone supported its construction."
  },
  {
    "id": "rumor-36",
    "from": "ocean-depths-31",
    "to": "gabbro-s-island-24",
    "x1": 2940,
    "y1": 1658.4624050110467,
    "x2": 2460.9973,
    "y2": 1331.5422349889534,
    "rumorText": "Gabbro says there’s a strong current beneath the surface of the ocean that prevents anything from sinking below it."
  },
  {
    "id": "rumor-37",
    "from": "ocean-depths-31",
    "to": "construction-yard-27",
    "x1": 3050,
    "y1": 1650.9135802469136,
    "x2": 3345,
    "y2": 1409.0864197530864,
    "rumorText": "The Nomai on the Construction Yard saw something sink beneath the underwater current, which they'd previously thought was impossible."
  },
  {
    "id": "rumor-38",
    "from": "ocean-depths-31",
    "to": "bramble-island-30",
    "x1": 3050,
    "y1": 1695.0210355987056,
    "x2": 3558,
    "y2": 1685.9789644012944,
    "rumorText": "Feldspar found a way to reach the core of Giant’s Deep."
  },
  {
    "id": "rumor-39",
    "from": "the-sunless-city-32",
    "to": "escape-pod-2-39",
    "x1": 822.3105134474328,
    "y1": 1885,
    "x2": 667.6894865525672,
    "y2": 2140,
    "rumorText": "The Nomai survivors who crashed on Ember Twin decided to seek shelter in the caves beneath their crashed escape pod. The Nomai discovered a promising long-term shelter site at the end of one of the passages beneath the escape pod."
  },
  {
    "id": "rumor-40",
    "from": "the-sunless-city-32",
    "to": "chert-s-camp-36",
    "x1": 814,
    "y1": 1815.857142857143,
    "x2": 581,
    "y2": 1849.142857142857,
    "rumorText": "Chert thinks the lack of surface ruins means the Nomai must have lived somewhere underground."
  },
  {
    "id": "rumor-41",
    "from": "black-hole-forge-33",
    "to": "the-hanging-city-41",
    "x1": 1408.512658227848,
    "y1": 1926,
    "x2": 1406.487341772152,
    "y2": 2246,
    "rumorText": "The Black Hole Forge is suspended below the Hanging City. I found a switch in the Meltwater District that raises and lowers the forge. The Black Hole Forge District is the highest district in the Hanging City. A Nomai named Poke planned to create a new advanced warp core in the Black Hole Forge."
  },
  {
    "id": "rumor-42",
    "from": "black-hole-forge-33",
    "to": "ash-twin-towers-29",
    "x1": 1379.823361823362,
    "y1": 1772,
    "x2": 1305.176638176638,
    "y2": 1575,
    "rumorText": "The Nomai crafted warp cores at the Black Hole Forge before delivering them to Ash Twin."
  },
  {
    "id": "rumor-43",
    "from": "nomai-mines-34",
    "to": "volcanic-testing-site-35",
    "x1": 1994,
    "y1": 1852.2455357142858,
    "x2": 2108,
    "y2": 1852.7544642857142,
    "rumorText": "The Nomai were mining ore somewhere on Timber Hearth."
  },
  {
    "id": "rumor-44",
    "from": "anglerfish-fossil-37",
    "to": "escape-pod-2-39",
    "x1": 947,
    "y1": 2122.8792650918635,
    "x2": 676,
    "y2": 2201.1207349081365,
    "rumorText": "I found a cave with an anglerfish fossil inside, but the opening is only big enough for my scout."
  },
  {
    "id": "rumor-45",
    "from": "anglerfish-fossil-37",
    "to": "the-hanging-city-41",
    "x1": 1057,
    "y1": 2136.4059405940593,
    "x2": 1351,
    "y2": 2293.5940594059407,
    "rumorText": "The Nomai learned how to evade anglerfish (theoretically, at least) by studying an anglerfish fossil they found on Ember Twin."
  },
  {
    "id": "rumor-46",
    "from": "anglerfish-fossil-37",
    "to": "the-sunless-city-32",
    "x1": 967.7491638795987,
    "y1": 2030,
    "x2": 903.2508361204013,
    "y2": 1885,
    "rumorText": "Nomai children used to play a game in Fossil Fish Cave. There is a way to enter Fossil Fish Cave from Stepping Stone Cave. The entrance from Stepping Stone Cave is hard to see unless the anglerfish is fed a light first."
  },
  {
    "id": "rumor-47",
    "from": "escape-pod-2-39",
    "to": "mural-panel-3-70",
    "x1": 676,
    "y1": 2261.2588172254664,
    "x2": 839.27122,
    "y2": 2392.64410966472,
    "rumorText": "One of the three Nomai escape pods landed somewhere on the Hourglass Twins."
  },
  {
    "id": "rumor-48",
    "from": "escape-pod-2-39",
    "to": "chert-s-camp-36",
    "x1": 600.6805555555555,
    "y1": 2140,
    "x2": 546.3194444444445,
    "y2": 1934,
    "rumorText": "Chert saw a Nomai shipwreck shooting a beam of light into the sky somewhere on Ember Twin's southern hemisphere."
  },
  {
    "id": "rumor-49",
    "from": "the-hanging-city-41",
    "to": "old-settlement-42",
    "x1": 1351,
    "y1": 2323.0002272575775,
    "x2": 976.967735,
    "y2": 2323.0017727424224,
    "rumorText": "The Nomai decided to migrate from the Old Settlement to the northern glacier. They used gravity crystals to craft a stable path beneath the surface."
  },
  {
    "id": "rumor-50",
    "from": "old-settlement-42",
    "to": "escape-pod-1-44",
    "x1": 976.967735,
    "y1": 2370.064193201564,
    "x2": 1082,
    "y2": 2459.9378067984358,
    "rumorText": "The Nomai survivors who crashed on Brittle Hollow climbed down the cliff to a shelter site below the surface."
  },
  {
    "id": "rumor-51",
    "from": "gravity-cannon-43",
    "to": "frozen-nomai-shuttle-46",
    "x1": 2844.9988000000003,
    "y1": 2530.4806979613486,
    "x2": 2675,
    "y2": 2618.5173520386516,
    "rumorText": "The Nomai shuttle that's frozen on the Interloper can be called home to the gravity cannon on Ember Twin."
  },
  {
    "id": "rumor-52",
    "from": "escape-pod-1-44",
    "to": "mural-panel-3-70",
    "x1": 1082,
    "y1": 2488.758564369163,
    "x2": 905.27122,
    "y2": 2430.144261378502,
    "rumorText": "One of the three Nomai escape pods landed somewhere on Brittle Hollow."
  },
  {
    "id": "rumor-53",
    "from": "submerged-structure-45",
    "to": "burned-slide-reel-69",
    "x1": 3902.695102384329,
    "y1": 2530,
    "x2": 3924.3444385694024,
    "y2": 2446.2000599999997,
    "rumorText": "According to a slide reel, a strange vault was encased in a large metal structure and lowered underwater."
  },
  {
    "id": "rumor-54",
    "from": "submerged-structure-45",
    "to": "reservoir-40",
    "x1": 3882.8025,
    "y1": 2530,
    "x2": 3882.8025,
    "y2": 2381.00003,
    "rumorText": "I found a diagram of a hollow metal structure suspended by chains. There is a round hole underneath that appears to be the only entrance."
  },
  {
    "id": "rumor-55",
    "from": "escape-pod-3-47",
    "to": "mural-panel-3-70",
    "x1": 780.1247160015575,
    "y1": 2580,
    "x2": 845.7963903990654,
    "y2": 2465.3994,
    "rumorText": "One of the three Nomai escape pods never made it out of Dark Bramble."
  },
  {
    "id": "rumor-56",
    "from": "nomai-grave-51",
    "to": "escape-pod-3-47",
    "x1": 668.1933085501859,
    "y1": 2849,
    "x2": 708.8066914498141,
    "y2": 2734,
    "rumorText": "The survivors from Escape Pod 3 abandoned the wreckage and attempted to return to the Vessel. The survivors decided to follow the closer of the two Vessel beacons due to their limited air supply. They planned to leave a trail of lights behind them in case someone heard their distress signal."
  },
  {
    "id": "rumor-57",
    "from": "island-tower-52",
    "to": "cinder-isles-53",
    "x1": 4046,
    "y1": 3082.756434933229,
    "x2": 3938.0024,
    "y2": 3084.241765066771,
    "rumorText": "I found a projection that reveals a cave entrance at the base of a rocky island with a tall tower."
  },
  {
    "id": "rumor-58",
    "from": "quantum-shrine-57",
    "to": "tower-of-quantum-knowledge-8",
    "x1": 616,
    "y1": 465.77682403433477,
    "x2": 482,
    "y2": 477.27896995708153,
    "rumorText": "The Nomai built a shrine on the Quantum Moon to aid in the pilgrimage to its sixth location."
  },
  {
    "id": "rumor-59",
    "from": "sixth-location-59",
    "to": "quantum-moon-locator-17",
    "x1": 674.9834311575714,
    "y1": 656.2057000000001,
    "x2": 708.1777110530358,
    "y2": 792,
    "rumorText": "The Quantum Moon sometimes disappears, possibly to an unknown sixth location."
  },
  {
    "id": "rumor-60",
    "from": "sixth-location-59",
    "to": "tower-of-quantum-knowledge-8",
    "x1": 615.9256,
    "y1": 573.3343120546647,
    "x2": 482,
    "y2": 508.5892349316692,
    "rumorText": "Many Nomai went on a pilgrimage during which the Quantum Moon carried them to its sixth and most secret location. To explore the sixth location, the shrine on the Quantum Moon must be on the moon’s north pole."
  },
  {
    "id": "rumor-61",
    "from": "tornado-simulation-65",
    "to": "construction-yard-27",
    "x1": 3498.016613761514,
    "y1": 1148.19786,
    "x2": 3434.973143730811,
    "y2": 1287,
    "rumorText": "The Nomai at the Southern Observatory constructed a model of Giant's Deep that revealed how an object might sink below the strong ocean current."
  },
  {
    "id": "rumor-62",
    "from": "ash-twin-tower-designs-66",
    "to": "black-hole-forge-33",
    "x1": 1464.7193240901213,
    "y1": 1321.95,
    "x2": 1417.1403812824956,
    "y2": 1772,
    "rumorText": "There are tower designs in the High Energy Lab that reveal each warp receiver's location."
  },
  {
    "id": "rumor-63",
    "from": "sealed-vault-75",
    "to": "river-lowlands-48",
    "x1": 3915.8025,
    "y1": 2711.0798081564512,
    "x2": 4247.1025,
    "y2": 2711.8689864059147,
    "rumorText": "A slide reel from the River Lowlands showed a strange vault being closed and sealed with chains and a glowing symbol."
  },
  {
    "id": "rumor-64",
    "from": "sealed-vault-75",
    "to": "cinder-isles-53",
    "x1": 3882.8271937274894,
    "y1": 2757.2012,
    "x2": 3882.9612437875167,
    "y2": 3007.9982,
    "rumorText": "A slide reel from the Cinder Isles showed a glowing symbol and chains appear around a strange vault."
  },
  {
    "id": "rumor-65",
    "from": "sealed-vault-75",
    "to": "hidden-gorge-49",
    "x1": 3849.8025,
    "y1": 2711.0820244186834,
    "x2": 3530,
    "y2": 2711.865292635528,
    "rumorText": "A slide reel from the Hidden Gorge showed a glowing symbol and chains appear around a strange vault."
  },
  {
    "id": "rumor-66",
    "from": "slide-burning-room-76",
    "to": "map-projection-1-81",
    "x1": 4219.3008,
    "y1": 2828.4862329303483,
    "x2": 3797.1025,
    "y2": 2946.013867069652,
    "rumorText": "A map I found in the Abandoned Temple reveals a secret location somewhere within the Stranger."
  },
  {
    "id": "rumor-67",
    "from": "slide-burning-room-78",
    "to": "map-projection-3-80",
    "x1": 3538.4006,
    "y1": 2867.3987082170484,
    "x2": 3571.4033,
    "y2": 2911.1009917829515,
    "rumorText": "A map I found in the Abandoned Temple reveals a secret location somewhere within the Stranger."
  },
  {
    "id": "rumor-68",
    "from": "symbol-room-83",
    "to": "subterranean-lake-74",
    "x1": 4051.5398268717017,
    "y1": 2923.6992,
    "x2": 3976.765373128298,
    "y2": 2657.2012,
    "rumorText": "The light coming out of the vault gave me a vision of climbing a spiral staircase to a room near the top of a tower. One of the Stranger's inhabitants pointed at a mural of an identical tower beneath a ringed planet, then picked up an artifact and carried it downstairs to a room with a green fire. Some time later, two of the lamps in the mural room turned off, plunging the mural into darkness and revealing a secret passage. The passage lead to three wooden containers, each marked with a glowing vault seal."
  },
  {
    "id": "rumor-69",
    "from": "slide-burning-room-84",
    "to": "map-projection-2-82",
    "x1": 3801.0137960753827,
    "y1": 3141.8010000000004,
    "x2": 3712.991503924617,
    "y2": 3002,
    "rumorText": "A map I found in the Abandoned Temple reveals a secret location somewhere within the Stranger."
  },
  {
    "id": "rumor-70",
    "from": "forbidden-archive-86",
    "to": "slide-burning-room-76",
    "x1": 4288.966020259221,
    "y1": 3155.7998000000002,
    "x2": 4257.334779740779,
    "y2": 2865.5,
    "rumorText": "I found a hidden slide reel that shows a container marked with a glowing symbol being handed to a shadowy figure. The figure follows a procession of lights through a forest to a candlelit building, where they carry the container into a secret passage behind a roaring fireplace."
  },
  {
    "id": "rumor-71",
    "from": "forbidden-archive-87",
    "to": "slide-burning-room-78",
    "x1": 3345.275727517843,
    "y1": 3155.8,
    "x2": 3483.124872482157,
    "y2": 2869.8999999999996,
    "rumorText": "The reel I found in the slide burning room shows a container marked with a glowing symbol being handed to a shadowy figure. The lights are extinguished, and the figure carries the container into a secret passage behind a mural of a large tree."
  },
  {
    "id": "rumor-72",
    "from": "forbidden-archive-88",
    "to": "slide-burning-room-84",
    "x1": 3805.6846876768145,
    "y1": 3334.7998000000002,
    "x2": 3822.4178123231854,
    "y2": 3234.201,
    "rumorText": "The reel I found in the slide burning room shows a container marked with a glowing symbol being handed to a shadowy figure. The lights are extinguished, and the figure carries the container down into a dark well."
  }
];