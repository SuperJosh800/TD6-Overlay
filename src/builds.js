// Winning CHIMPS runs played in 2026, as "round: tower tiers". The round is when the player bought it, or
// had to have it by; it's left out where they only gave the order. A second tower of a kind is
// "Bomb Shooter #2". To add your own run, copy one and change it; `by`, `played` and `guide` can be left out.
const RUNS = [
  {
    map: "Four Circles",
    difficulty: "Beginner",
    by: "BTD6 Master",
    played: "December 2026, update 58",
    guide: "https://bloon.games/how-to-beat-chimps-on-four-circles/",
    steps: `
      6: Quincy
      15: Monkey Buccaneer 2-2-0
      29: Monkey Buccaneer 3-2-0
      38: Monkey Village 4-2-0
      47: Monkey Buccaneer 4-2-0
      61: Monkey Buccaneer 5-2-0
      88: Tack Shooter 5-0-2
      94: Wizard Monkey 2-0-5`,
  },
  {
    map: "Frozen Over",
    difficulty: "Beginner",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=i9VtGB2U1Jc",
    steps: `
      Quincy
      Wizard Monkey 2-1-0
      Wizard Monkey 2-2-0
      Monkey Sub 1-0-0
      Monkey Sub 2-0-1
      Wizard Monkey 3-2-0
      Monkey Sub 2-0-3
      Glue Gunner 3-2-0
      Monkey Village 2-0-0
      Wizard Monkey 4-2-0
      Glue Gunner 4-2-0
      Monkey Village 3-2-0
      Alchemist 4-0-1
      Glue Gunner 5-2-0
      Wizard Monkey 5-2-0`,
  },
  {
    map: "In The Loop",
    difficulty: "Beginner",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=ffEAS7qG9QY",
    steps: `
      Quincy
      Sniper Monkey 0-0-2
      Wizard Monkey 2-2-0
      Monkey Village 2-2-0
      Glue Gunner 3-2-0
      Wizard Monkey 3-2-0
      Glue Gunner 5-2-0
      Wizard Monkey 5-2-0
      Alchemist 4-0-1`,
  },
  {
    map: "Middle Of The Road",
    difficulty: "Beginner",
    by: "dudewzi",
    played: "December 2026, update 58",
    guide: "https://www.youtube.com/watch?v=8yNjxUkt0dk",
    steps: `
      6: Quincy
      8: Boomerang Monkey 0-0-1
      14: Boomerang Monkey 0-2-2
      17: Boomerang Monkey 0-2-3
      23: Monkey Village 0-0-0
      29: Monkey Village 0-0-2
      30: Monkey Village #2 0-1-0
      34: Monkey Village #2 0-2-0
      37: Boomerang Monkey 0-2-4
      38: Monkey Village #2 0-2-2
      38: Monkey Village 1-0-2
      39: Monkey Village 2-0-2
      40: Glue Gunner 0-0-0
      41: Monkey Village 4-0-2
      45: Glue Gunner 3-2-0
      47: Glue Gunner 4-2-0
      58: Glue Gunner 5-2-0
      62: Tack Shooter 0-0-0
      63: Tack Shooter 4-2-0
      82: Tack Shooter 5-2-0`,
  },
  {
    map: "Monkey Meadow",
    difficulty: "Beginner",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=vQnuztLSz2Q",
    steps: `
      Quincy
      Wizard Monkey 2-0-0
      Wizard Monkey 2-2-0
      Wizard Monkey 3-2-0
      Spike Factory 3-2-0
      Monkey Village 2-2-0
      Glue Gunner 4-2-0
      Wizard Monkey 5-2-0
      Glue Gunner 5-2-0`,
  },
  {
    map: "One Two Tree",
    difficulty: "Beginner",
    by: "Geek Artist Gamer",
    played: "September 2026, update 56",
    guide: "https://www.youtube.com/watch?v=84BMAvXGtnA",
    steps: `
      6: Tack Shooter 0-0-0
      6: Tack Shooter #2 0-0-0
      8: Boomerang Monkey 0-0-0
      9: Boomerang Monkey 0-0-1
      10: Boomerang Monkey 1-0-1
      11: Boomerang Monkey 2-0-1
      14: Boomerang Monkey 3-0-1
      15: Boomerang Monkey 3-0-2
      18: Striker Jones
      20: Dart Monkey 0-1-2
      21: Dart Monkey 0-2-2
      23: Dart Monkey 0-2-3
      30: Boomerang Monkey 4-0-2
      35: Dart Monkey 0-2-4
      41: Monkey Village 2-2-0
      41: Glue Gunner 0-0-0
      41: Ice Monkey 0-2-2
      42: Ice Monkey 0-2-3
      60: Boomerang Monkey 5-0-2
      63: Ice Monkey 0-2-4
      64: Glue Gunner 3-2-0
      67: Glue Gunner 4-2-0
      73: Monkey Village 2-3-0
      80: Glue Gunner 5-2-0
      88: Mermonkey 0-2-4
      92: Mermonkey 0-2-5
      97: Ice Monkey 0-2-5
      99: Alchemist 4-2-0`,
  },
  {
    map: "Scrapyard",
    difficulty: "Beginner",
    by: "Geek Artist Gamer",
    played: "September 2026, update 56",
    guide: "https://www.youtube.com/watch?v=G-8VVyAWPZs",
    steps: `
      6: Boomerang Monkey 0-0-0
      6: Dart Monkey 0-0-0
      7: Boomerang Monkey 1-0-0
      9: Boomerang Monkey 2-0-0
      12: Boomerang Monkey 3-0-1
      14: Boomerang Monkey 3-0-2
      17: Striker Jones
      24: Dart Monkey 0-2-3
      28: Boomerang Monkey 4-0-2
      37: Monkey Village 2-1-0
      38: Monkey Village 2-2-0
      40: Dart Monkey 0-2-4
      43: Glue Gunner 3-2-0
      61: Boomerang Monkey 5-0-2
      64: Glue Gunner 4-2-0
      78: Glue Gunner 5-2-0
      79: Ice Monkey 0-1-4
      80: Ice Monkey 0-2-4
      82: Monkey Village 2-3-0
      90: Ice Monkey 0-2-5
      96: Alchemist 4-2-0
      99: Mermonkey 0-0-4
      100: Mermonkey 0-2-5`,
  },
  {
    map: "Skates",
    difficulty: "Beginner",
    by: "BTD6 Master",
    played: "April 2026",
    guide: "https://bloon.games/how-to-beat-chimps-on-skates/",
    steps: `
      Druid 0-0-0
      Sniper Monkey 0-0-0
      Obyn Greenfoot
      Sniper Monkey 0-2-2
      Monkey Village 2-0-2
      Sniper Monkey 0-2-3
      Sniper Monkey 0-2-4
      Druid 2-4-0
      Sniper Monkey 0-2-5
      Spike Factory 2-5-0
      Druid 2-5-0`,
  },
  {
    map: "The Cabin",
    difficulty: "Beginner",
    by: "BeatbloonsBob",
    played: "June 2026",
    guide: "https://www.youtube.com/watch?v=xBAtynw7gPQ",
    steps: `
      Quincy
      Monkey Sub 1-0-0 (Strong)
      Monkey Sub 1-0-1
      Wizard Monkey 1-0-1
      Monkey Sub 1-0-2
      Wizard Monkey 2-0-2
      Monkey Buccaneer 2-2-0
      Monkey Sub 1-0-4
      Wizard Monkey 3-0-2
      Monkey Sub 2-0-4
      Monkey Buccaneer 4-2-0
      Monkey Village 2-2-0
      Wizard Monkey 4-0-2
      Monkey Buccaneer 5-2-0
      Glue Gunner 5-1-0
      Wizard Monkey 5-0-2
      Glue Gunner 5-2-0
      Alchemist 4-0-1
      Alchemist #2 4-0-1
      Sniper Monkey 4-0-2`,
  },
  {
    map: "Town Center",
    difficulty: "Beginner",
    by: "Geek Artist Gamer",
    played: "September 2026, update 56",
    guide: "https://www.youtube.com/watch?v=4Js8efnr4dc",
    steps: `
      6: Boomerang Monkey 0-0-0
      6: Tack Shooter 0-0-0
      8: Boomerang Monkey 1-0-1
      10: Boomerang Monkey 2-0-1
      12: Boomerang Monkey 3-0-1
      14: Boomerang Monkey 3-0-2
      17: Gwendolin
      20: Dart Monkey 0-2-2
      24: Dart Monkey 0-2-3
      29: Dart Monkey 0-2-4
      34: Boomerang Monkey 4-0-2
      39: Monkey Village 1-2-0
      40: Monkey Village 2-2-0
      41: Tack Shooter 2-0-3
      43: Tack Shooter 2-0-4
      61: Boomerang Monkey 5-0-2
      78: Glue Gunner 4-2-0
      79: Glue Gunner 5-2-0
      81: Monkey Village 2-3-0
      87: Mermonkey 0-2-4
      92: Mermonkey 0-2-5
      97: Tack Shooter 2-0-5
      99: Alchemist 4-2-0`,
  },
  {
    map: "Tree Stump",
    difficulty: "Beginner",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=x-xJEWkL0uQ",
    steps: `
      Quincy
      Sniper Monkey 0-1-2
      Boomerang Monkey 3-0-1
      28: Boomerang Monkey 4-0-2
      Monkey Village 3-2-0
      Wizard Monkey 3-1-0
      Glue Gunner 0-0-0
      Sniper Monkey 0-2-5
      Glue Gunner 4-2-0
      Wizard Monkey 5-2-0
      Glue Gunner 5-2-0`,
  },
  {
    map: "Ancient Portal",
    difficulty: "Intermediate",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=RtSL6RUWAO4",
    steps: `
      Quincy
      Monkey Sub 2-0-1
      Alchemist 2-0-0 (Strong)
      Monkey Sub 2-0-3
      Alchemist 3-0-1
      Monkey Sub 2-0-4
      Wizard Monkey 4-2-0
      Monkey Village 2-0-0
      Glue Gunner 4-2-0
      Monkey Village 3-2-0
      Glue Gunner 5-2-0
      Wizard Monkey 5-2-0
      Monkey Village 4-2-0
      Alchemist 4-0-1
      Spike Factory 2-0-5 (Smart)`,
  },
  {
    map: "Balance",
    difficulty: "Intermediate",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=wWIBqJ4bTOA",
    steps: `
      Sauda
      Monkey Sub 2-0-1
      Boomerang Monkey 3-0-2
      Monkey Sub 2-0-4
      Boomerang Monkey 4-0-2
      Alchemist 3-2-0 (Strong)
      Wizard Monkey 0-2-4
      Monkey Buccaneer 5-2-0
      Boomerang Monkey 5-0-2
      Wizard Monkey 0-2-5
      Spike Factory 2-0-5`,
  },
  {
    map: "Downstream",
    difficulty: "Intermediate",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=XzK9_eOlzu4",
    steps: `
      Quincy
      Monkey Sub 1-0-1
      Wizard Monkey 2-2-0
      Monkey Sub 2-0-4
      Wizard Monkey 4-2-0
      Alchemist 4-0-1
      Monkey Village 2-2-0
      Monkey Buccaneer 5-2-0
      Wizard Monkey 5-2-0
      Boomerang Monkey 5-0-2`,
  },
  {
    map: "Firing Range",
    difficulty: "Intermediate",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=_PM_WfS-nOc",
    steps: `
      Monkey Sub 0-0-0
      Dart Monkey 0-0-0 (Strong)
      Monkey Sub 1-0-1
      Psi
      Monkey Sub 2-0-2
      Monkey Buccaneer 2-2-0
      Monkey Buccaneer 3-2-0
      Monkey Sub 2-0-4
      Monkey Village 2-2-0
      Monkey Buccaneer 5-2-0
      Monkey Village 4-2-0
      Ice Monkey 5-2-0
      Tack Shooter 2-0-5`,
  },
  {
    map: "Haunted",
    difficulty: "Intermediate",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=LJuBp-nHYno",
    steps: `
      Dart Monkey 0-0-0 (Strong)
      Monkey Sub 0-0-0
      Monkey Sub 0-0-1
      Sauda
      Monkey Sub 2-0-2
      Monkey Buccaneer 2-2-0 (Strong)
      Monkey Sub 2-0-4
      Monkey Buccaneer 3-2-0
      Dart Monkey 0-0-3
      Dart Monkey #2 0-0-3
      Monkey Buccaneer 4-2-0
      59: Monkey Village 2-2-0
      Mermonkey 4-2-0
      Monkey Buccaneer 5-2-0
      Monkey Village 4-2-0
      Alchemist 4-0-1
      Glue Gunner 5-2-0
      Wizard Monkey 4-2-0
      Wizard Monkey 5-2-0
      Glue Gunner #2 0-2-4 (Strong)`,
  },
  {
    map: "KartsNDarts",
    difficulty: "Intermediate",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=6WLkBUvqWvc",
    steps: `
      Quincy
      Dart Monkey 0-3-2
      Alchemist 3-0-1 (Strong)
      Boomerang Monkey 4-0-2
      Monkey Village 4-2-0
      Ice Monkey 4-2-0
      Tack Shooter 2-0-5
      Ice Monkey 5-2-0
      Boomerang Monkey 5-0-2
      Spike Factory 2-0-5 (Close)`,
  },
  {
    map: "Moon Landing",
    difficulty: "Intermediate",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=cSmSH9JAgBQ",
    steps: `
      Dart Monkey 0-0-0 (Close)
      Sniper Monkey 0-0-0
      Dart Monkey #2 0-0-0
      Dart Monkey 0-1-0
      Dart Monkey #2 0-1-0
      Obyn Greenfoot
      Sniper Monkey 0-2-2
      Heli Pilot 3-0-2
      Sniper Monkey 0-2-4
      Monkey Village 2-2-0
      Sniper Monkey 0-2-5
      Wizard Monkey 0-2-5
      Wizard Monkey #2 5-2-0
      Alchemist 4-0-1
      Spike Factory 2-0-5`,
  },
  {
    map: "Polyphemus",
    difficulty: "Intermediate",
    by: "BTD6 Master",
    played: "May 2026",
    guide: "https://bloon.games/how-to-beat-chimps-on-polyphemus/",
    steps: `
      Druid 0-0-0
      Sniper Monkey 0-0-0
      Obyn Greenfoot
      Monkey Village 0-0-2
      Sniper Monkey 0-2-2
      Sniper Monkey 0-2-3
      40: Sniper Monkey 0-2-4
      40: Monkey Village 2-0-2
      Alchemist 4-2-0
      Sniper Monkey 0-2-5
      Druid 4-0-2
      Druid 5-0-2
      96: Spike Factory 2-0-5`,
  },
  {
    map: "Rake",
    difficulty: "Intermediate",
    by: "BeatbloonsBob",
    played: "June 2026",
    guide: "https://www.youtube.com/watch?v=yIlrhysKjPg",
    steps: `
      Desperado 0-0-0
      Desperado #2 0-0-0
      Tack Shooter 0-0-2
      Sauda
      Spike Factory 0-0-2
      28: Spike Factory 2-0-3
      Alchemist 3-2-0
      Ice Monkey 0-0-0
      Boomerang Monkey 4-0-2
      Tack Shooter 1-0-4
      Tack Shooter 2-0-4
      Ice Monkey 4-2-0
      Tack Shooter 2-0-5
      Monkey Village 4-2-0
      Alchemist #2 4-0-1
      Alchemist 4-2-0
      Boomerang Monkey 5-0-2
      Spike Factory 2-0-5
      Ice Monkey 5-2-0`,
  },
  {
    map: "Scrapyard Derby",
    difficulty: "Intermediate",
    by: "BTD6 Master",
    played: "December 2026, update 58",
    guide: "https://bloon.games/how-to-beat-chimps-on-scrapyard-derby/",
    steps: `
      Sauda
      Tack Shooter 3-0-2
      Tack Shooter 4-0-2
      Alchemist 4-2-0
      40: Wizard Monkey 2-0-4
      Monkey Village 4-0-0
      Sniper Monkey 4-0-2
      Boomerang Monkey 5-2-0
      Tack Shooter 5-0-2
      Wizard Monkey 2-0-5`,
  },
  {
    map: "Spice Islands",
    difficulty: "Intermediate",
    by: "BeatbloonsBob",
    played: "July 2026",
    guide: "https://www.youtube.com/watch?v=Gihef44ImJI",
    steps: `
      Mermonkey 0-0-0
      Mermonkey #2 0-0-0
      Mermonkey 2-0-0
      Mermonkey #2 2-0-0
      Sniper Monkey 0-0-0 (Strong)
      Silas
      Sniper Monkey 1-0-2
      Ice Monkey 4-2-0
      Sniper Monkey 2-0-3
      Monkey Village 2-2-0
      Monkey Village 4-2-0
      Ice Monkey #2 0-2-4
      Monkey Buccaneer 4-2-0
      Ice Monkey 5-2-0
      Spike Factory 2-5-0
      Ice Monkey #2 0-2-5`,
  },
  {
    map: "Cornfield",
    difficulty: "Advanced",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=f_J04Y_M5c4",
    steps: `
      Sauda
      Dart Monkey 0-0-0 (Strong)
      Dart Monkey #2 3-0-1
      Dart Monkey #2 4-0-2
      Monkey Village 0-0-0
      Boomerang Monkey 4-0-2
      Boomerang Monkey #2 2-0-4 (Strong)
      Dart Monkey #2 5-0-2
      Monkey Village 4-2-0
      Boomerang Monkey 5-0-2
      Glue Gunner 5-2-0
      Spike Factory 2-5-0`,
  },
  {
    map: "Mushroom Grotto",
    difficulty: "Advanced",
    by: "BTD6 Master",
    played: "April 2026",
    guide: "https://bloon.games/how-to-beat-chimps-on-mushroom-grotto/",
    steps: `
      Mermonkey 0-0-0
      Mermonkey #2 0-0-0
      Dart Monkey 0-0-0
      Dart Monkey #2 0-0-0
      Obyn Greenfoot
      Druid 0-0-0
      Druid #2 0-0-0
      Sniper Monkey 0-2-2
      Sniper Monkey 0-2-3
      Sniper Monkey 0-2-4
      Alchemist 4-2-0
      Monkey Village 2-0-2
      Druid 4-0-2
      Druid #2 4-0-2
      Sniper Monkey 0-2-5
      Druid 5-0-2
      Spike Factory 2-0-4
      Spike Factory 2-0-5`,
  },
  {
    map: "Dark Castle",
    difficulty: "Expert",
    by: "BeatbloonsBob",
    played: "February 2026",
    guide: "https://www.youtube.com/watch?v=W0naQh_vc7E",
    steps: `
      Desperado 0-0-0
      Desperado #2 0-0-0
      Dart Monkey 0-0-0
      Mermonkey 0-0-0
      Mermonkey 1-0-0
      Dart Monkey 0-3-1
      Mermonkey 2-0-0
      Silas
      Mermonkey 2-1-0
      Mermonkey 2-2-0
      Spike Factory 2-0-2 (Smart)
      Spike Factory 3-0-2
      Mermonkey 3-2-0
      Mermonkey 4-2-0
      Monkey Village 4-2-0
      Ice Monkey 2-0-4
      Ice Monkey #2 4-2-0
      Dart Monkey 0-3-2
      Spike Factory 4-0-2
      Ice Monkey 2-0-5
      Ice Monkey #2 5-2-0
      Spike Factory #2 2-5-0`,
  },
];

/** "Bomb Shooter #2" is the tower "Bomb Shooter". */
export const towerName = (slot) => slot.replace(/ #\d+$/, "");

function parseStep(line) {
  const [, round, slot, tiers, target] = /^(?:(\d+): )?(.+?)(?: (\d-\d-\d))?(?: \((.+)\))?$/.exec(line.trim());
  return { round: round ? Number(round) : null, slot, tiers: (tiers ?? "0-0-0").split("-").map(Number), target };
}

export const BUILDS = RUNS.map((run) => ({ ...run, steps: run.steps.trim().split("\n").map(parseStep) }));
