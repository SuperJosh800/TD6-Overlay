import { BUILDS, towerName } from "./builds.js";
import { bloonsIn, FIRST_ROUND, LAST_ROUND, popCash, roundBonus } from "./rounds.js";
import { TOWERS } from "./towers.js";

/** What each player starts with, by the number of players. Everything the bloons pay is split evenly. */
export const START_CASH = { 1: 650, 2: 550, 3: 500, 4: 450 };

/**
 * The game, as both windows share it: { round, cash, players, build, handed, towers }.
 *   cash: what the screen shows, or null when it can't be read
 *   players: 1, or up to 4 in co-op
 *   build: the map of the locked-in run, or null
 *   handed: which teammate, 1 to 3, buys a tower of the run, by slot; you buy the rest
 *   towers: what the team owns, as { slot, tiers, since, mate }: "Bomb Shooter #2", [0, 3, 2], the round
 *     it was placed, and which teammate's it is, or 0 for yours
 */
export const lockedBuild = (game) => BUILDS.find((b) => b.map === game.build);

const sum = (list) => list.reduce((total, n) => total + n, 0);
const covers = (tiers, lowest) => tiers.every((t, i) => t >= lowest[i]);
const higher = (a, b) => a.map((t, i) => Math.max(t, b[i]));

/** Two paths at most, and only one of them past tier 2. */
export const validTiers = (tiers) =>
  tiers.every((t) => t <= 5) && tiers.filter((t) => t > 0).length <= 2 && tiers.filter((t) => t > 2).length <= 1;

/** What it takes to get a tower from `from` (null: not placed yet) to `to`, as [name, price] pairs. */
export function purchases(slot, from, to) {
  const { cost, paths } = TOWERS[towerName(slot)];
  const upgrades = paths.flatMap((path, i) => path.slice(from?.[i] ?? 0, to[i]));
  return from ? upgrades : [[towerName(slot), cost], ...upgrades];
}

export const priceOf = (slot, from, to) => sum(purchases(slot, from, to).map(([, price]) => price));

/** The towers after buying `tiers` for `slot`, which places the tower if it isn't there yet; `mate` is who does. */
export function withTower(towers, slot, tiers, round, mate = 0) {
  const owned = towers.find((t) => t.slot === slot);
  if (!owned) return [...towers, { slot, tiers, since: round, mate }];
  return towers.map((t) => (t === owned ? { ...t, tiers: higher(t.tiers, tiers) } : t));
}

/** Which teammate buys this tower of the run, or 0 for you, also when that teammate isn't in this game. */
export const buyerOf = (game, slot) => (game.handed[slot] < game.players ? game.handed[slot] : 0);

/**
 * The next free name for another tower of a kind: "Bomb Shooter", then "Bomb Shooter #2". It skips
 * the towers of the run that someone else buys, so theirs don't count as your steps, or yours as theirs.
 */
export function newSlot(game, name, mate) {
  const steps = lockedBuild(game)?.steps ?? [];
  for (let n = 1; ; n++) {
    const slot = n === 1 ? name : `${name} #${n}`;
    const elsewhere = steps.some((s) => s.slot === slot) && buyerOf(game, slot) !== mate;
    if (!elsewhere && !game.towers.some((t) => t.slot === slot)) return slot;
  }
}

/** What the rounds before this one paid one player, less what `towers` cost. */
function savedBy({ round, players }, towers) {
  let cash = START_CASH[players] - sum(towers.map((t) => priceOf(t.slot, null, t.tiers)));
  for (let r = FIRST_ROUND; r < round; r++) cash += (popCash(r) + roundBonus(r)) / players;
  return cash;
}

/**
 * Your cash, and what this round's pops still pay you. Without a screen read it's worked out from the
 * rounds played and the towers you own.
 */
export function cashNow(game) {
  const { round, cash, players, towers } = game;
  const atStart = savedBy(game, towers.filter((t) => !t.mate));
  const pops = popCash(round) / players;
  if (cash === null) return { have: Math.max(0, Math.floor(atStart)), estimate: true, stillToPop: pops };
  const popped = Math.min(pops, Math.max(0, cash - atStart));
  return { have: cash, estimate: false, stillToPop: pops - popped };
}

/** What one teammate has. Always worked out: the app only sees your cash. */
function mateCash(game, mate) {
  // More than your share could have saved up means they sent you some. Nothing shows who, so it's split.
  const mostOfMine = savedBy(game, game.towers.filter((t) => !t.mate)) + popCash(game.round) / game.players;
  const sent = Math.max(0, (game.cash ?? 0) - mostOfMine) / (game.players - 1);
  const have = savedBy(game, game.towers.filter((t) => t.mate === mate)) - sent;
  return { have: Math.max(0, Math.floor(have)), stillToPop: popCash(game.round) / game.players };
}

/**
 * The locked-in run's steps with what each costs now, and the round its money comes in when they're
 * bought in order, each from the cash of the player who buys it. CHIMPS has no interest, so
 * buying the next step as soon as you can is never worse.
 */
export function planSteps(game) {
  const purses = Array.from({ length: game.players }, (_, mate) => {
    const { have, stillToPop } = mate ? mateCash(game, mate) : cashNow(game);
    return { have, earned: have + stillToPop, spent: 0, round: game.round };
  });
  let towers = game.towers;
  return (lockedBuild(game)?.steps ?? []).map((step) => {
    const owned = towers.find((t) => t.slot === step.slot);
    const mate = owned?.mate ?? buyerOf(game, step.slot);
    if (owned && covers(owned.tiers, step.tiers)) return { ...step, mate, done: true };
    const from = owned?.tiers ?? null;
    const to = owned ? higher(owned.tiers, step.tiers) : step.tiers;
    // This tower was upgraded another way.
    if (!validTiers(to)) return { ...step, mate, blocked: from };
    const parts = purchases(step.slot, from, to);
    const cost = sum(parts.map(([, price]) => price));
    const payer = purses[mate];
    payer.spent += cost;
    while (payer.earned < payer.spent && payer.round < LAST_ROUND) {
      payer.earned += (roundBonus(payer.round) + popCash(payer.round + 1)) / game.players;
      payer.round++;
    }
    const at = payer.earned >= payer.spent ? payer.round : null;
    towers = withTower(towers, step.slot, to, at ?? LAST_ROUND, mate);
    return { ...step, mate, from, to, parts, cost, at, affordable: payer.spent <= payer.have };
  });
}

/** The first step you still have to buy. */
export const nextStep = (steps) => steps.find((s) => !s.done && !s.blocked && !s.mate);

// The XP each hero level from 2 takes for Quincy, and what each round gives on Beginner maps, from the version 58 data.
const LEVEL_XP = [180, 460, 1000, 1860, 3280, 5180, 8320, 9380, 13620, 16380, 14400, 16650, 14940, 16380, 17820, 19260, 20700, 16470, 17280];
const heroXp = (round) => (round <= 20 ? 20 * round + 20 : round <= 50 ? 40 * round - 380 : 90 * round - 2880);

/** The level a hero placed in round `since` has reached by itself at the start of `round`. Co-op splits the XP. */
export function heroLevel({ slot, since }, round, players = 1) {
  let xp = 0;
  for (let r = since; r < round; r++) xp += heroXp(r) / TOWERS[slot].xp / players;
  let level = 1;
  for (const needed of LEVEL_XP) {
    xp -= needed;
    if (xp < 0) break;
    level++;
  }
  return level;
}

/** What a tower can hit on its own at a round; see `hits` in towers.js. */
function hits(tower, round, kind, players) {
  const { kind: type, hits: from } = TOWERS[towerName(tower.slot)];
  if (type === "hero") return heroLevel(tower, round, players) >= (from[kind] ?? Infinity);
  return (from[kind] ?? []).some((lowest) => covers(tower.tiers, [...lowest].map(Number)));
}

// Which entry of `hits` covers what a tower still has to manage by itself.
const HITS = { camo: "camo", lead: "lead", black: "black", "camo lead": "camoLead", "camo black": "camoBlack", "lead black": "leadBlack", "camo lead black": "ddt" };

// Upgrades that let other towers hit more: Acidic Mixture Dip, Radar Scanner and Monkey Intelligence Bureau.
const HELPERS = [
  { name: "Alchemist", path: 0, tier: 2, gives: ["lead"] },
  { name: "Monkey Village", path: 1, tier: 2, gives: ["camo"] },
  { name: "Monkey Village", path: 1, tier: 3, gives: ["camo", "lead", "black"] },
];
const SUPPORT = ["Alchemist", "Monkey Village"];

/**
 * The towers that hit a kind of bloon at a round, helpers first, or [] when nothing does. `needs`
 * says what the bloon is: some of "camo", "lead" and "black", in that order. Helpers count for
 * every tower: the app can't see which ones are in their range.
 */
export function whoHits(towers, round, needs, players = 1) {
  const helpers = HELPERS.flatMap((h) => {
    const tower = towers.find((t) => towerName(t.slot) === h.name && t.tiers[h.path] >= h.tier);
    return tower ? [{ tower, gives: h.gives }] : [];
  });
  const groups = [[], ...helpers.map((h) => [h]), helpers];
  for (const group of groups) {
    const left = needs.filter((n) => !group.some((h) => h.gives.includes(n)));
    // Cheap towers that can hit a DDT don't stop one: it takes a tier 5, or tier 3 and up with a Bureau.
    const lowest = !needs.includes("black") ? 0 : group.some((h) => h.gives.includes("black")) ? 3 : 5;
    const by = towers.filter((t) =>
      !SUPPORT.includes(towerName(t.slot)) && t.tiers.some((tier) => tier >= lowest) && (!left.length || hits(t, round, HITS[left.join(" ")], players)));
    if (by.length) return [...new Set(group.map((h) => h.tower)), ...by.slice(0, 2)];
  }
  return [];
}

const isCamoLead = (b) => b.type === "Lead" && b.mods.includes("Camo");
/** The kinds of bloon a defence can miss completely, and good ways to cover each. */
const CHECKS = [
  { kind: "camo", name: "Camo", needs: ["camo"], sent: (b) => b.mods.includes("Camo"), fixes: ["Ninja Monkey 0-0-0", "Dart Monkey 0-0-2", "Sniper Monkey 0-1-0"] },
  { kind: "lead", name: "Lead", needs: ["lead"], sent: (b) => b.type === "Lead", fixes: ["Bomb Shooter 0-0-0", "Boomerang Monkey 0-0-2", "Druid 1-0-0"] },
  { kind: "camoLead", name: "Camo lead", needs: ["camo", "lead"], sent: isCamoLead, fixes: ["Wizard Monkey 0-1-2", "Druid 1-3-0", "Monkey Village 0-2-0"] },
  { kind: "ddt", name: "DDTs", needs: ["camo", "lead", "black"], sent: (b) => b.type === "Ddt", fixes: ["Monkey Village 0-3-0", "Spike Factory 2-0-5", "Ninja Monkey 1-0-5"] },
];

const parseTower = (text) => ({ slot: text.slice(0, -6), tiers: text.slice(-5).split("-").map(Number) });

/** Every kind of bloon still to come: the next round that sends it, what covers it, or how to. */
export function defenceChecks(game) {
  // Each player's steps are paid from their own cash, so their rounds can be out of order.
  const steps = planSteps(game).filter((s) => s.at).sort((a, b) => a.at - b.at);
  return CHECKS.flatMap(({ kind, name, needs, sent, fixes }) => {
    let due = game.round;
    while (due <= LAST_ROUND && !bloonsIn(due).some(sent)) due++;
    if (due > LAST_ROUND) return [];
    const now = whoHits(game.towers, game.round, needs, game.players);
    if (now.length) return [{ kind, name, due, state: "ready", by: now }];
    // What you own can level into it, and the run can buy it in time.
    let towers = game.towers;
    for (let r = game.round; r <= due; r++) {
      // Money that only comes in during the round itself may be too late for it.
      const bought = steps.filter((s) => s.at === r && (r < due || s.affordable));
      for (const s of bought) towers = withTower(towers, s.slot, s.to, r, s.mate);
      const by = whoHits(towers, r, needs, game.players);
      if (by.length) return [{ kind, name, due, state: "planned", from: r, by }];
    }
    const options = fixes.map(parseTower).map(({ slot, tiers }) => {
      const mine = game.towers.find((t) => t.slot === slot && !t.mate);
      const to = mine ? higher(mine.tiers, tiers) : tiers;
      return validTiers(to) ? { slot, tiers: to, cost: priceOf(slot, mine?.tiers ?? null, to) } : null;
    });
    // The run may still cover it, only not surely in time.
    let all = game.towers;
    const late = steps.find((s) => whoHits((all = withTower(all, s.slot, s.to, s.at, s.mate)), s.at, needs, game.players).length)?.at ?? null;
    return [{ kind, name, due, state: "missing", by: [], late, options: options.filter(Boolean) }];
  });
}
