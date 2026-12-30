// Pieces both windows draw.
import { withTower } from "./advice.js";
import { bloonsIn } from "./rounds.js";
import { THREATS } from "./threats.js";

const MOAB_CLASS = ["Moab", "Bfb", "Zomg", "Ddt", "Bad"];
const MOD_LETTERS = { Camo: "C", Regrow: "R", Fortified: "F" };

export function el(tag, className, ...children) {
  const node = document.createElement(tag);
  node.className = className;
  node.append(...children.filter((c) => c !== null && c !== undefined));
  return node;
}

export const money = (n) => `$${Math.round(n).toLocaleString("en-US")}`;

/** Teammates are numbered by you; the app can't see their P1 to P4. */
export const mateName = (mate) => `Teammate ${mate}`;

/** "Ninja Monkey 1-0-2", or just the name for a hero or a tower without upgrades. */
export const towerText = ({ slot, tiers, mate }) => `${tiers.some((t) => t > 0) ? `${slot} ${tiers.join("-")}` : slot}${mate ? ` (${mateName(mate).toLowerCase()})` : ""}`;

function bloonChip({ count, type, mods }) {
  const big = MOAB_CLASS.includes(type);
  const icon = big ? el("span", `blimp ${type}`, type.toUpperCase()) : el("span", `bloon ${type}`);
  const badges = mods.map((mod) => el("span", `mod ${mod}`, MOD_LETTERS[mod]));
  const chip = el("span", "chip", icon, ...badges, `×${count}`);
  chip.title = [...mods, big ? type.toUpperCase() : type].join(" ");
  return chip;
}

export function roundRow(n, current, ...extra) {
  const kind = [n === current ? "now" : "", THREATS.some((t) => t.round === n) ? "threat" : ""].join(" ");
  return el("div", `round ${kind}`, el("span", "number", String(n)), el("span", "bloons", ...bloonsIn(n).map(bloonChip)), ...extra);
}

export function when(round, current) {
  const away = round - current;
  return away <= 0 ? "Now" : away === 1 ? "Next round" : `In ${away} rounds`;
}

/** What the message after a change says, and what its Undo puts back. It closes by itself unless it `stays`. */
export const undoFor = (game, text, stays = false) => ({ text, stays, towers: game.towers, at: Date.now() });

/** Records that you, or the teammate whose step it is, bought a step of the run, with Undo. */
export function buy(game, step) {
  const text = `Bought ${towerText({ slot: step.slot, tiers: step.to, mate: step.mate })}`;
  overlay.update({ towers: withTower(game.towers, step.slot, step.to, game.round, step.mate), undo: undoFor(game, text) });
}

/** Clears your towers for a new game, with Undo. The run stays locked in. */
export const newGame = (game) => ({ towers: [], undo: undoFor(game, "New game started", true) });
