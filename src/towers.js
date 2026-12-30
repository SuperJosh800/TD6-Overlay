// Towers at CHIMPS (Hard) prices, from the game's version 58 data as exported in
// github.com/Antonzlo/btd6-tech-wiki. Each path lists its five upgrades with their prices.
//
// `hits` gives the lowest tiers from which its normal attacks (not abilities) can always damage:
// camo, lead and black bloons, each pair of those, and DDTs, which are all three. A hero has the
// level it needs instead, and `xp`: how much more XP than Quincy it takes to level.
export const TOWERS = {
  "Quincy": { kind: "hero", cost: 585, xp: 1, paths: [], hits: { black: 1, camo: 5, camoBlack: 5, lead: 7, camoLead: 7 } },
  "Admiral Brickell": { kind: "hero", cost: 970, xp: 1.425, paths: [], hits: { lead: 1, black: 1, leadBlack: 1, camo: 7, camoLead: 7, camoBlack: 7, ddt: 7 } },
  "Adora": { kind: "hero", cost: 1080, xp: 1.71, paths: [], hits: { lead: 1, black: 1, leadBlack: 1 } },
  "Benjamin": { kind: "hero", cost: 1295, xp: 1.5, paths: [], hits: {} },
  "Captain Churchill": { kind: "hero", cost: 2160, xp: 1.71, paths: [], hits: { lead: 1, black: 5, camo: 6, camoLead: 6, camoBlack: 6 } },
  "Corvus": { kind: "hero", cost: 1430, xp: 1.425, paths: [], hits: { lead: 1, black: 1, leadBlack: 1 } },
  "Dan D'Monke": { kind: "hero", cost: 700, xp: 1.425, paths: [], hits: { black: 1 } },
  "Etienne": { kind: "hero", cost: 700, xp: 1, paths: [], hits: { black: 1, camo: 5, camoBlack: 5, lead: 20, camoLead: 20 } },
  "Ezili": { kind: "hero", cost: 595, xp: 1.425, paths: [], hits: { camo: 1, lead: 1, black: 1, camoLead: 1, camoBlack: 1, leadBlack: 1, ddt: 1 } },
  "Geraldo": { kind: "hero", cost: 810, xp: 1, paths: [], hits: { black: 1 } },
  "Gwendolin": { kind: "hero", cost: 785, xp: 1, paths: [], hits: { lead: 1, black: 1, leadBlack: 1 } },
  "Obyn Greenfoot": { kind: "hero", cost: 700, xp: 1, paths: [], hits: { lead: 1, black: 1, leadBlack: 1 } },
  "Pat Fusty": { kind: "hero", cost: 865, xp: 1.425, paths: [], hits: { lead: 1, black: 1, leadBlack: 1 } },
  "Psi": { kind: "hero", cost: 1080, xp: 1.5, paths: [], hits: { camo: 1, black: 1, camoBlack: 1, lead: 6, camoLead: 6, leadBlack: 6, ddt: 20 } },
  "Rosalia": { kind: "hero", cost: 945, xp: 1.425, paths: [], hits: { black: 1, lead: 2, leadBlack: 5 } },
  "Sauda": { kind: "hero", cost: 650, xp: 1.425, paths: [], hits: { camo: 1, black: 1, camoBlack: 1, lead: 13, camoLead: 13, leadBlack: 13, ddt: 13 } },
  "Silas": { kind: "hero", cost: 920, xp: 1.5, paths: [], hits: { camo: 1, black: 1, camoBlack: 1, lead: 2, camoLead: 2, leadBlack: 2, ddt: 2 } },
  "Striker Jones": { kind: "hero", cost: 755, xp: 1, paths: [], hits: { lead: 1 } },
  "Alchemist": {
    kind: "magic",
    cost: 595,
    paths: [
      [["Larger Potions", 270], ["Acidic Mixture Dip", 380], ["Berserker Brew", 1510], ["Stronger Stimulant", 3080], ["Permanent Brew", 51840]],
      [["Stronger Acid", 270], ["Perishing Potions", 515], ["Unstable Concoction", 3025], ["Transforming Tonic", 4535], ["Total Transformation", 48600]],
      [["Faster Throwing", 700], ["Acid Pool", 485], ["Lead to Gold", 1080], ["Rubber to Gold", 2970], ["Bloon Master Alchemist", 43200]],
    ],
    hits: { lead: ["000"], black: ["000"], leadBlack: ["000"] },
  },
  "Beast Handler": {
    kind: "support",
    cost: 270,
    paths: [
      [["Piranha", 170], ["Barracuda", 875], ["Great White", 2170], ["Orca", 13500], ["Megalodon", 48600]],
      [["Microraptor", 190], ["Adasaurus", 895], ["Velociraptor", 2230], ["Tyrannosaurus Rex", 10260], ["Giganotosaurus", 64800]],
      [["Gyrfalcon", 205], ["Horned Owl", 930], ["Golden Eagle", 2290], ["Giant Condor", 9720], ["Pouākai", 32400]],
    ],
    hits: { camo: ["001"], lead: ["005", "020", "300"], black: ["000"], camoLead: ["005"], camoBlack: ["001"], leadBlack: ["005", "020", "300"], ddt: ["005"] },
  },
  "Bloonscrapper": {
    kind: "support",
    cost: 920,
    paths: [
      [["Suckier", 380], ["Heavy Duty Suction", 485], ["Xenofitted Bloonchipper", 2700], ["Super Warp Funnel", 10260], ["Omni-Scrapper", 46665]],
      [["Wider Maw", 215], ["Metal Muncher", 540], ["Scrap Chomper", 1295], ["Scrap Belcher", 7775], ["Molten Maw", 54000]],
      [["Long Range Suck", 160], ["Larger Capacity", 700], ["All-Terrain Vac", 1190], ["Red-Activated Grind Engine", 3240], ["Roving Instrument Of Termination", 51840]],
    ],
    hits: { camo: ["000"], lead: ["005", "020"], black: ["000"], camoLead: ["020"], camoBlack: ["000"], leadBlack: ["005", "020"], ddt: ["020"] },
  },
  "Bomb Shooter": {
    kind: "primary",
    cost: 405,
    paths: [
      [["Bigger Bombs", 270], ["Heavy Bombs", 700], ["Really Big Bombs", 1190], ["Bloon Impact", 3025], ["Bloon Crush", 59400]],
      [["Faster Reload", 270], ["Missile Launcher", 430], ["MOAB Mauler", 1080], ["MOAB Assassin", 3725], ["MOAB Eliminator", 28080]],
      [["Extra Range", 215], ["Frag Bombs", 325], ["Cluster Bombs", 755], ["Recursive Cluster", 2700], ["Bomb Blitz", 32400]],
    ],
    hits: { lead: ["000"], black: ["032", "302", "500"], leadBlack: ["500"] },
  },
  "Boomerang Monkey": {
    kind: "primary",
    cost: 340,
    paths: [
      [["Improved Rangs", 215], ["Glaives", 300], ["Glaive Ricochet", 650], ["M.O.A.R Glaives", 2160], ["Glaive Lord", 35100]],
      [["Faster Throwing", 190], ["Faster Rangs", 270], ["Bionic Boomerang", 1350], ["Turbo Charge", 4535], ["Perma Charge", 37800]],
      [["Long Range Rangs", 110], ["Red Hot Rangs", 325], ["Kylie Boomerang", 1405], ["MOAB Press", 2915], ["MOAB Domination", 54000]],
    ],
    hits: { camo: ["500"], lead: ["002"], black: ["000"], camoLead: ["502"], camoBlack: ["500"], leadBlack: ["002"], ddt: ["502"] },
  },
  "Dart Monkey": {
    kind: "primary",
    cost: 215,
    paths: [
      [["Sharp Shots", 150], ["Razor Sharp Shots", 215], ["Spike-o-pult", 345], ["Juggernaut", 1945], ["Ultra-Juggernaut", 16200]],
      [["Quick Shots", 110], ["Very Quick Shots", 205], ["Triple Shot", 485], ["Super Monkey Fan Club", 7775], ["Plasma Monkey Fan Club", 48600]],
      [["Long Range Darts", 95], ["Enhanced Eyesight", 215], ["Crossbow", 620], ["Sharp Shooter", 2215], ["Crossbow Master", 23220]],
    ],
    hits: { camo: ["002"], lead: ["005", "400"], black: ["000"], camoLead: ["005", "402"], camoBlack: ["002"], leadBlack: ["005", "400"], ddt: ["005", "402"] },
  },
  "Dartling Gunner": {
    kind: "military",
    cost: 920,
    paths: [
      [["Focused Firing", 325], ["Laser Shock", 970], ["Laser Cannon", 3240], ["Plasma Accelerator", 12690], ["Ray of Doom", 81000]],
      [["Advanced Targeting", 270], ["Faster Barrel Spin", 1025], ["Hydra Rocket Pods", 4860], ["Rocket Storm", 5400], ["M.A.D", 59400]],
      [["Faster Swivel", 160], ["Powerful Darts", 1295], ["Buckshot", 3240], ["Bloon Area Denial System", 12960], ["Bloon Exclusion Zone", 62640]],
    ],
    hits: { camo: ["010"], lead: ["030", "400"], black: ["000"], camoLead: ["030", "410"], camoBlack: ["010"], leadBlack: ["030", "400"], ddt: ["030", "410"] },
  },
  "Desperado": {
    kind: "primary",
    cost: 325,
    paths: [
      [["Quickdraw", 215], ["Standoff", 215], ["Big Iron", 1295], ["Twin Sixes", 6265], ["The Blazing Sun", 17820]],
      [["Eagle Eye", 160], ["Bullseye", 380], ["Deadeye", 3240], ["Bounty Hunter", 6480], ["Golden Justice", 45360]],
      [["Wanderer", 235], ["Nomad", 300], ["Enforcer", 2270], ["Avenger", 10260], ["The Desert Phantom", 33480]],
    ],
    hits: { camo: ["000"], lead: ["005", "030", "300"], black: ["000"], camoLead: ["015", "030", "300"], camoBlack: ["000"], leadBlack: ["005", "030", "300"], ddt: ["015", "030", "300"] },
  },
  "Druid": {
    kind: "magic",
    cost: 430,
    paths: [
      [["Hard Thorns", 380], ["Heart of Thunder", 920], ["Druid of the Storm", 1835], ["Ball Lightning", 4860], ["Monarch of Storms", 64800]],
      [["Thorn Swarm", 270], ["Heart of Oak", 380], ["Druid of the Jungle", 1135], ["Jungle's Bounty", 5290], ["Spirit of the Forest", 37800]],
      [["Druidic Reach", 110], ["Heart of Vengeance", 325], ["Druid of Wrath", 650], ["Poplust", 2540], ["Avatar of Wrath", 48600]],
    ],
    hits: { camo: ["030", "400"], lead: ["100"], black: ["000"], camoLead: ["130", "400"], camoBlack: ["030", "400"], leadBlack: ["100"], ddt: ["130", "400"] },
  },
  "Engineer Monkey": {
    kind: "support",
    cost: 380,
    paths: [
      [["Sentry Gun", 540], ["Faster Engineering", 430], ["Sprockets", 620], ["Sentry Expert", 2700], ["Sentry Champion", 34560]],
      [["Larger Service Area", 270], ["Deconstruction", 380], ["Cleansing Foam", 970], ["Overclock", 14580], ["Ultraboost", 77760]],
      [["Oversize Nails", 485], ["Pin", 235], ["Double Gun", 485], ["Bloon Trap", 3890], ["XXXL Trap", 48600]],
    ],
    hits: { lead: ["400"], black: ["000"], leadBlack: ["500"] },
  },
  "Glue Gunner": {
    kind: "primary",
    cost: 245,
    paths: [
      [["Glue Soak", 215], ["Corrosive Glue", 325], ["Bloon Dissolver", 2160], ["Bloon Liquefier", 5400], ["The Bloon Solver", 24300]],
      [["Bigger Globs", 110], ["Glue Splatter", 700], ["Glue Hose", 2105], ["Glue Strike", 6480], ["Glue Storm", 17280]],
      [["Stickier Glue", 300], ["Stronger Glue", 430], ["MOAB Glue", 3890], ["Relentless Glue", 4320], ["Super Glue", 25920]],
    ],
    hits: { lead: ["005", "400"], black: ["005", "400"], leadBlack: ["005", "400"] },
  },
  "Heli Pilot": {
    kind: "military",
    cost: 1620,
    paths: [
      [["Quad Darts", 865], ["Pursuit", 540], ["Razor Rotors", 1565], ["Apache Dartship", 21600], ["Apache Prime", 48600]],
      [["Bigger Jets", 325], ["IFR", 650], ["Downdraft", 3780], ["Support Chinook", 10260], ["Special Poperations", 32400]],
      [["Faster Darts", 270], ["Faster Firing", 380], ["MOAB Shove", 3670], ["Comanche Defense", 9180], ["Comanche Commander", 37800]],
    ],
    hits: { camo: ["020"], lead: ["003", "300"], black: ["000"], camoLead: ["023", "320"], camoBlack: ["020"], leadBlack: ["300"], ddt: ["320"] },
  },
  "Ice Monkey": {
    kind: "primary",
    cost: 430,
    paths: [
      [["Permafrost", 160], ["Cold Snap", 380], ["Ice Shards", 1620], ["Embrittlement", 2485], ["Super Brittle", 30240]],
      [["Enhanced Freeze", 215], ["Deep Freeze", 325], ["Arctic Wind", 2970], ["Snowstorm", 5130], ["Absolute Zero", 22680]],
      [["Larger Radius", 160], ["Re-Freeze", 215], ["Cryo Cannon", 2050], ["Icicles", 2970], ["Icicle Impale", 32400]],
    ],
    hits: { camo: ["050", "200"], lead: ["200"], black: ["000"], camoLead: ["200"], camoBlack: ["050", "200"], leadBlack: ["200"], ddt: ["200"] },
  },
  "Mermonkey": {
    kind: "magic",
    cost: 325,
    paths: [
      [["Trident Efficiency", 160], ["Trident Swiftness", 270], ["Abyss Dweller", 1945], ["Abyssal Warrior", 4535], ["Lord of the Abyss", 24840]],
      [["Sharper Prongs", 215], ["Tidal Chill", 245], ["Riptide Champion", 2160], ["Arctic Knight", 8640], ["Popseidon", 56160]],
      [["Echosense Precision", 215], ["Echosense Network", 300], ["Alluring Melody", 2160], ["Symphonic Resonance", 8210], ["The Final Harmonic", 27000]],
    ],
    hits: { camo: ["001"], lead: ["030"], black: ["000"], camoLead: ["031"], camoBlack: ["001"], leadBlack: ["030"], ddt: ["031"] },
  },
  "Monkey Ace": {
    kind: "military",
    cost: 865,
    paths: [
      [["Rapid Fire", 485], ["Lots More Darts", 595], ["Fighter Plane", 1080], ["Operation: Dart Storm", 3565], ["Sky Shredder", 45900]],
      [["Exploding Pineapple", 215], ["Spy Plane", 380], ["Bomber Ace", 970], ["Ground Zero", 17280], ["Tsar Bomba", 28080]],
      [["Sharper Darts", 540], ["Centered Path", 595], ["Neva-Miss Targeting", 2755], ["Spectre", 25270], ["Flying Fortress", 97200]],
    ],
    hits: { camo: ["020"], lead: ["004", "010", "300"], black: ["000"], camoLead: ["020"], camoBlack: ["020"], leadBlack: ["005", "500"], ddt: ["025", "520"] },
  },
  "Monkey Buccaneer": {
    kind: "military",
    cost: 430,
    paths: [
      [["Faster Shooting", 295], ["Double Shot", 350], ["Destroyer", 3725], ["Aircraft Carrier", 8640], ["Carrier Flagship", 28080]],
      [["Grape Shot", 595], ["Hot Shot", 540], ["Cannon Ship", 970], ["Monkey Pirates", 4210], ["Pirate Lord", 31320]],
      [["Long Range", 215], ["Crow's Nest", 380], ["Merchantman", 2590], ["Favored Trades", 5940], ["Trade Empire", 24840]],
    ],
    hits: { camo: ["002"], lead: ["020", "400"], black: ["000"], camoLead: ["022", "402"], camoBlack: ["002"], leadBlack: ["020", "500"], ddt: ["022", "502"] },
  },
  "Monkey Sub": {
    kind: "military",
    cost: 350,
    paths: [
      [["Longer Range", 140], ["Advanced Intel", 540], ["Submerge and Support", 755], ["Bloontonium Reactor", 2590], ["Energizer", 30240]],
      [["Barbed Darts", 485], ["Heat-tipped Darts", 325], ["Ballistic Missile", 1460], ["First Strike Capability", 14040], ["Pre-emptive Strike", 31320]],
      [["Twin Guns", 485], ["Airburst Darts", 1080], ["Triple Guns", 1190], ["Armor Piercing Darts", 2700], ["Sub Commander", 27000]],
    ],
    hits: { camo: ["050", "400"], lead: ["020"], black: ["000"], camoLead: ["050", "420"], camoBlack: ["050", "400"], leadBlack: ["020"], ddt: ["050", "420"] },
  },
  "Monkey Village": {
    kind: "support",
    cost: 1295,
    paths: [
      [["Bigger Radius", 430], ["Jungle Drums", 1620], ["Primary Training", 865], ["Primary Mentoring", 2700], ["Primary Expertise", 27000]],
      [["Grow Blocker", 270], ["Radar Scanner", 2160], ["Monkey Intelligence Bureau", 8100], ["Call to Arms", 21600], ["Homeland Defense", 43200]],
      [["Monkey Business", 540], ["Monkey Commerce", 540], ["Monkey Town", 10800], ["Monkey City", 3240], ["Monkeyopolis", 5400]],
    ],
    hits: {},
  },
  "Mortar Monkey": {
    kind: "military",
    cost: 650,
    paths: [
      [["Bigger Blast", 325], ["Bloon Buster", 540], ["Shell Shock", 890], ["The Big One", 7560], ["The Biggest One", 38880]],
      [["Faster Reload", 430], ["Rapid Reload", 540], ["Heavy Shells", 970], ["Artillery Battery", 7020], ["Pop and Awe", 41040]],
      [["Increased Accuracy", 215], ["Burny Stuff", 430], ["Signal Flare", 1190], ["Shattering Shells", 10260], ["Blooncineration", 43200]],
    ],
    hits: { camo: ["001"], lead: ["000"], black: ["005", "030"], camoLead: ["001"], camoBlack: ["005", "031"], leadBlack: ["005", "030"], ddt: ["005", "031"] },
  },
  "Ninja Monkey": {
    kind: "magic",
    cost: 430,
    paths: [
      [["Ninja Discipline", 380], ["Sharp Shurikens", 380], ["Double Shot", 970], ["Bloonjitsu", 2970], ["Grandmaster Ninja", 37800]],
      [["Distraction", 270], ["Counter-Espionage", 430], ["Shinobi Tactics", 1295], ["Bloon Sabotage", 5615], ["Grand Saboteur", 23760]],
      [["Seeking Shuriken", 325], ["Caltrops", 485], ["Flash Bomb", 2430], ["Sticky Bomb", 5400], ["Master Bomber", 43200]],
    ],
    hits: { camo: ["000"], lead: ["003"], black: ["000"], camoLead: ["003"], camoBlack: ["000"], leadBlack: ["003"], ddt: ["003"] },
  },
  "Skywarden": {
    kind: "magic",
    cost: 220,
    paths: [
      [["Aerial Attunement", 150], ["Zephyr Sense", 190], ["Wind Weaver", 1295], ["Galesage", 3240], ["Farwind Seer", 20520]],
      [["Storm's Pulse", 190], ["Thundering Arc", 295], ["Galvanic Conduit", 2700], ["Thunder's Decree", 3780], ["Stormwrath Archon", 34560]],
      [["Shatterpoint", 160], ["Icebore", 270], ["Coldchain", 1620], ["Frozen Verdict", 4210], ["Winter's Mercy", 21600]],
    ],
    hits: { camo: ["200"], lead: ["003", "020"], black: ["000"], camoLead: ["203", "220"], camoBlack: ["200"], leadBlack: ["003", "020"], ddt: ["203", "220"] },
  },
  "Sniper Monkey": {
    kind: "military",
    cost: 380,
    paths: [
      [["Full Metal Jacket", 380], ["Large Caliber", 1405], ["Deadly Precision", 2375], ["Maim MOAB", 6805], ["Cripple MOAB", 34560]],
      [["Night Vision Goggles", 270], ["Shrapnel Shot", 485], ["Bouncing Bullet", 2270], ["Supply Drop", 8210], ["Elite Sniper", 12960]],
      [["Fast Firing", 485], ["Even Faster Firing", 485], ["Semi-Automatic", 2915], ["Full Auto Rifle", 4430], ["Elite Defender", 16090]],
    ],
    hits: { camo: ["010"], lead: ["100"], black: ["000"], camoLead: ["110"], camoBlack: ["010"], leadBlack: ["100"], ddt: ["110"] },
  },
  "Spike Factory": {
    kind: "support",
    cost: 1080,
    paths: [
      [["Bigger Stacks", 865], ["White Hot Spikes", 650], ["Spiked Balls", 2485], ["Spiked Mines", 10260], ["Super Mines", 135000]],
      [["Faster Production", 650], ["Even Faster Production", 865], ["MOAB SHREDR", 2700], ["Spike Storm", 8640], ["Carpet of Spikes", 48600]],
      [["Long Reach", 160], ["Directed Spikes", 430], ["Long Life Spikes", 1405], ["Deadly Spikes", 3890], ["Perma-Spike", 32400]],
    ],
    hits: { camo: ["000"], lead: ["200"], black: ["000"], camoLead: ["200"], camoBlack: ["000"], leadBlack: ["200"], ddt: ["200"] },
  },
  "Super Monkey": {
    kind: "magic",
    cost: 2700,
    paths: [
      [["Laser Blasts", 2160], ["Plasma Blasts", 2700], ["Sun Avatar", 21600], ["Sun Temple", 108000], ["True Sun God", 540000]],
      [["Super Range", 1620], ["Epic Range", 2050], ["Robo Monkey", 8100], ["Tech Terror", 27000], ["The Anti-Bloon", 75600]],
      [["Knockback", 3240], ["Ultravision", 1295], ["Dark Knight", 6050], ["Dark Champion", 60000], ["Legend of the Night", 178900]],
    ],
    hits: { camo: ["002"], lead: ["004", "040", "200"], black: ["000"], camoLead: ["004", "042", "202"], camoBlack: ["002"], leadBlack: ["004", "040", "200"], ddt: ["004", "042", "202"] },
  },
  "Tack Shooter": {
    kind: "primary",
    cost: 280,
    paths: [
      [["Faster Shooting", 160], ["Even Faster Shooting", 235], ["Hot Shots", 650], ["Ring of Fire", 3780], ["Inferno Ring", 49140]],
      [["Long Range Tacks", 110], ["Super Range Tacks", 245], ["Blade Shooter", 595], ["Blade Maelstrom", 2915], ["Super Maelstrom", 16200]],
      [["More Tacks", 160], ["Even More Tacks", 160], ["Tack Sprayer", 485], ["Overdrive", 3455], ["The Tack Zone", 21600]],
    ],
    hits: { lead: ["050", "300"], black: ["000"], leadBlack: ["050", "300"] },
  },
  "Wizard Monkey": {
    kind: "magic",
    cost: 270,
    paths: [
      [["Guided Magic", 190], ["Arcane Blast", 485], ["Arcane Mastery", 1565], ["Arcane Spike", 10800], ["Archmage", 34560]],
      [["Fireball", 325], ["Wall of Fire", 865], ["Dragon's Breath", 3565], ["Summon Phoenix", 6480], ["Wizard Lord Phoenix", 54000]],
      [["Intense Magic", 325], ["Monkey Sense", 325], ["Shimmer", 1405], ["Necromancer: Unpopped Army", 3240], ["Prince of Darkness", 28620]],
    ],
    hits: { camo: ["002"], lead: ["004", "010", "400"], black: ["000"], camoLead: ["004", "012", "402"], camoBlack: ["002"], leadBlack: ["004", "010", "400"], ddt: ["004", "012", "402"] },
  },
};
