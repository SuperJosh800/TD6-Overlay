import { cashNow, defenceChecks, heroLevel, buyerOf, lockedBuild, newSlot, nextStep, planSteps, priceOf, validTiers, withTower } from "./advice.js";
import { BUILDS, towerName } from "./builds.js";
import { FIRST_ROUND, LAST_ROUND, popCash, roundBonus } from "./rounds.js";
import { THREATS } from "./threats.js";
import { TOWERS } from "./towers.js";
import { buy, el, mateName, money, newGame, roundRow, towerText, undoFor, when } from "./view.js";

let game = await overlay.getGame();
// The open dialog: { add: true, mate } to add a tower for you (0) or a teammate, { slot } for one you have, or null.
let open = null;

const byId = (id) => document.getElementById(id);
/** Changes the game after something you did here, with Undo. */
function act(text, change) {
  const next = { ...change, undo: undoFor(game, text) };
  // Shown at once, so the dialog for a tower you just added finds it.
  game = { ...game, ...next };
  overlay.update(next);
}

/** `key` finds the button again after a redraw, to keep the keyboard focus on it. */
function button(key, className, label, onClick) {
  const node = el("button", className, ...[label].flat());
  node.dataset.key = key;
  node.onclick = onClick;
  return node;
}

function link(url, text) {
  const node = el("a", "", text);
  node.href = url;
  node.target = "_blank";
  return node;
}

/** The tower's class colour and tiers, as BTD6 players write them. */
function badge(slot, tiers) {
  const { kind } = TOWERS[towerName(slot)];
  return el("span", `badge ${kind}`, kind === "hero" ? "Hero" : tiers.join("-"));
}

function bar() {
  return [
    el("h1", "", "TD6 Overlay"),
    el("p", "soft", game.status),
    overlay.web ? link("https://github.com/SuperJosh800/TD6-Overlay/releases/latest/download/TD6-Overlay-Setup.exe", "Get the Windows app with the in-game overlay") : null,
    el("div", "end",
      overlay.readGame ? button("read", `btn small ${game.reading ? "" : "main"}`, game.reading ? "Stop reading" : "Read my game", overlay.readGame) : null,
      button("back", "btn small", "Round −", () => overlay.nudge(-1)),
      button("forward", "btn small", "Round +", () => overlay.nudge(1)),
      button("new", "btn small", "New game", () => overlay.update({ round: FIRST_ROUND, ...newGame(game) }))),
  ].filter(Boolean);
}

function top(build, steps, cash) {
  const done = steps.filter((s) => s.done).length;
  const about = build
    ? [el("span", "", el("b", "", `${done} of ${steps.length}`), " bought"), build.guide && link(build.guide, "Where each tower goes")]
    : ["Lock in a run to see what to buy and when."];
  const players = [1, 2, 3, 4].map((n) => {
    const node = button(`players ${n}`, "", String(n), () => overlay.update({ players: n }));
    node.ariaPressed = String(n === game.players);
    return node;
  });
  return [
    el("div", "plate", el("small", "", "Round"), String(game.round)),
    el("div", "who", el("h2", "", build?.map ?? "No run locked in"), el("p", "stats", ...about),
      el("div", "players", el("span", "soft", "Players"), ...players)),
    el("div", "cash", el("b", "", `${cash.estimate ? "About " : ""}${money(cash.have)}`), el("small", "", cash.estimate ? "from your towers" : "read from the game")),
  ];
}

function buyBox(step, cash) {
  if (!step) return el("div", "step idle", el("h3", "", "Buy next"), el("p", "mid", game.build ? (game.players > 1 ? "You've bought your part of the run." : "You've bought the whole run.") : "Lock in a run to get a shopping list."));
  const short = step.cost - cash.have;
  const upgrades = step.parts.map(([name]) => name).filter((name) => name !== towerName(step.slot));
  const about = [upgrades.join(", "), step.target && `Set it to ${step.target}`].filter(Boolean);
  const share = Math.min(100, Math.max(0, (100 * cash.have) / step.cost));
  const meter = el("div", "meter", el("i", ""));
  meter.firstChild.style.width = `${share}%`;
  const late = step.round ? step.at - step.round : 0;
  const timing = step.affordable
    ? "You have the cash."
    : step.at === null
      ? `Not affordable by round 100${game.players > 1 ? " on your share of the cash. Hand something to a teammate." : "."}`
      : `${money(short)} to go. Ready in round ${step.at}${late > 0 ? `, ${late} ${late === 1 ? "round" : "rounds"} later than the run` : ""}.`;
  return el("div", `step ${step.affordable ? "on" : ""}`,
    el("h3", "", "Buy next"),
    el("div", "mid",
      el("div", "unit", badge(step.slot, step.to), el("b", "", step.slot), el("span", "price", money(step.cost))),
      about.length ? el("p", "soft", `${about.join(". ")}.`) : null,
      meter,
      el("p", "", timing)),
    button("bought", "btn", "Bought it", () => buy(game, step)));
}

function threatBox() {
  const threat = THREATS.find((t) => t.round >= game.round);
  return el("div", `step ${threat.round - game.round <= 1 ? "warn" : ""}`,
    el("h3", "", "Get ready for"),
    el("div", "mid", el("b", "big", threat.title), el("p", "", threat.need)),
    el("p", "soft", `${when(threat.round, game.round)}, round ${threat.round}`));
}

function afterBox(steps, next) {
  const later = steps.filter((s) => !s.done && !s.blocked && !s.mate && s !== next).slice(0, 3);
  const rows = later.map((s) => el("li", "", badge(s.slot, s.to), el("span", "grow", s.slot, el("small", "soft", s.at ? `Round ${s.at}` : "Too late"))));
  return el("div", `step ${later.length ? "" : "idle"}`, el("h3", "", "After that"), later.length ? el("ul", "after", ...rows) : el("p", "mid", game.build ? "Nothing else to save for." : "The steps after it show here."));
}

const doNow = (steps, cash) => {
  const next = nextStep(steps);
  return [el("h2", "", "Do now"), el("div", "do", buyBox(next, cash), threatBox(), afterBox(steps, next))];
};

function checkTile({ name, due, state, by, from, late, options }) {
  const names = by.map(towerText).join(", ");
  const text = state === "ready" ? names : state === "planned" ? (from <= game.round && !by.some((t) => t.mate) ? `Buy ${names} now` : `Round ${from}: ${names}`) : late ? `Your run covers it in round ${late}, which may be too late. To be safe, add one of:` : "Nothing yet. Add one of:";
  const fixes = (options ?? []).map((o) => el("li", "", badge(o.slot, o.tiers), el("span", "grow", o.slot), el("b", "", money(o.cost))));
  // Far-off gaps can wait; ones inside ten rounds can't.
  const urgent = state === "missing" && due - game.round <= 10;
  return el("div", `check ${state} ${urgent ? "urgent" : ""}`,
    el("h3", "", name),
    el("p", "soft", due === game.round ? "This round" : `Next in round ${due}`),
    el("p", "", text),
    fixes.length ? el("ul", "", ...fixes) : null);
}

function checks() {
  const list = defenceChecks(game);
  return list.length ? [el("h2", "", "Can you hit it?"), el("p", "soft", "Whether your towers can hurt it at all, not whether they're strong enough."), el("div", "checks", ...list.map(checkTile))] : [];
}

function towers() {
  const tiles = game.towers.map((t) => button(`tower ${t.slot}`, "tower", [badge(t.slot, t.tiers), t.slot, t.mate ? el("small", "soft", mateName(t.mate)) : ""], () => show({ slot: t.slot })));
  return [
    el("div", "head", el("h2", "", game.players > 1 ? "Your team's towers" : "Your towers"), button("add", "btn small", "Add tower", () => show({ add: true, mate: 0 }))),
    tiles.length ? el("div", "towers", ...tiles) : el("p", "soft", `Bought it adds towers here. Add anything else you${game.players > 1 ? " or your teammates" : ""} place, so the checks and prices count it.`),
  ];
}

function planRow(step, next, nextOfMates) {
  const status = step.done
    ? "Bought"
    : step.blocked
      ? `Yours is ${step.blocked.join("-")}`
      : step.at === null
        ? "Too late"
        : step.affordable
          ? "Buy now"
          : `Round ${step.at}`;
  const late = !step.done && step.round && step.at > step.round;
  // Only the owner can upgrade a tower, so all steps of one go to the same player, until it's placed.
  const placed = game.towers.some((t) => t.slot === step.slot);
  const owner = () => {
    const other = (buyerOf(game, step.slot) + 1) % game.players;
    const node = button(`owner ${step.slot} ${step.tiers.join("-")}`, `owner ${step.mate ? "mate" : ""}`, step.mate ? mateName(step.mate) : "You", () =>
      overlay.update({ handed: { ...game.handed, [step.slot]: other } }));
    node.disabled = placed;
    node.title = placed ? "Already placed" : other ? `Hand ${step.slot} to ${mateName(other).toLowerCase()}` : `Buy ${step.slot} yourself`;
    return node;
  };
  const theyBought = nextOfMates.includes(step) ? button(`mate bought ${step.mate}`, "owner", "Bought it", () => buy(game, step)) : null;
  return el("li", step.done ? "done" : step === next ? "next" : "",
    el("span", "number", String(step.round ?? "")),
    badge(step.slot, step.tiers),
    el("span", "grow", step.slot, step.target ? el("small", "soft", ` ${step.target}`) : null),
    el("span", "cost", step.cost ? money(step.cost) : ""),
    el("div", "status", el("span", late || step.blocked ? "late" : "", status), game.players > 1 ? owner() : null, theyBought));
}

function plan(build, steps) {
  const next = nextStep(steps);
  const nextOfMates = [1, 2, 3].map((mate) => steps.find((s) => s.mate === mate && !s.done && !s.blocked));
  return [
    el("div", "head", el("h2", "", "The run"), button("change", "btn small", "Change run", () => overlay.update({ build: null, handed: {} }))),
    el("p", "soft", `${about(build)}${steps.some((s) => s.round) ? "The left number is the round the player bought it." : "The player gave the order without rounds."} The right side is when you can afford it, at version 58 prices.`),
    game.players > 1 ? el("p", "soft", `The cash is split, so share the run: click You to hand that tower to a teammate${game.players > 2 ? ", and again for the next one" : ""}. They don't need the app.`) : null,
    el("ol", "plan", ...steps.map((s) => planRow(s, next, nextOfMates))),
  ].filter(Boolean);
}

/** "By dudewzi, December 2026, update 58. " */
const about = ({ by, played }) => (by || played ? `${[by && `By ${by}`, played].filter(Boolean).join(", ")}. ` : "");

function runCard(build) {
  const final = build.steps.filter((s) => s.tiers.includes(5) || TOWERS[towerName(s.slot)].kind === "hero");
  return el("li", "",
    el("div", "head", el("h3", "", build.map), button(`lock ${build.map}`, "btn small", "Lock in", () => overlay.update({ build: build.map }))),
    el("div", "finals", ...final.map((s) => el("span", "", badge(s.slot, s.tiers), towerName(s.slot)))),
    build.guide ? link(build.guide, about(build) || "Open the guide") : el("p", "soft", about(build)));
}

const runs = () => [
  el("h2", "", "Pick a run"),
  el("p", "soft", "Winning CHIMPS runs played in 2026, with their hero and tier 5 towers. Each one is for its own map; on another map, use it as a rough plan."),
  el("ol", "runs", ...BUILDS.flatMap((build, i) => [
    build.difficulty && build.difficulty !== BUILDS[i - 1]?.difficulty ? el("li", "group", `${build.difficulty} maps`) : null,
    runCard(build),
  ])),
];

function rounds() {
  const list = Array.from({ length: LAST_ROUND - game.round + 1 }, (_, i) => game.round + i);
  return [
    el("h2", "", "Rounds ahead"),
    el("p", "soft", "C is camo, R regrow, F fortified. The cash is for popping everything and finishing the round."),
    el("div", "ahead", ...list.map((n) => {
      const threat = THREATS.find((t) => t.round === n);
      const row = roundRow(n, game.round, el("span", "cost", money(popCash(n) + roundBonus(n))));
      if (threat) row.append(el("p", "note", el("b", "", threat.title), `. ${threat.need}.`));
      return row;
    })),
  ];
}

function addDialog({ mate }) {
  const pick = (name) => {
    const slot = newSlot(game, name, mate);
    act(`Added ${slot}${mate ? ` (${mateName(mate).toLowerCase()})` : ""}`, { towers: withTower(game.towers, slot, [0, 0, 0], game.round, mate) });
    show(TOWERS[name].kind === "hero" ? null : { slot });
  };
  // One hero each.
  const hasHero = game.towers.some((t) => TOWERS[towerName(t.slot)].kind === "hero" && t.mate === mate);
  const whose = Array.from({ length: game.players }, (_, value) => {
    const label = value ? mateName(value) : "Yours";
    const node = button(`whose ${value}`, "", label, () => show({ add: true, mate: value }));
    node.ariaPressed = String(value === mate);
    return node;
  });
  const names = Object.keys(TOWERS).filter((name) => TOWERS[name].kind !== "hero" || !hasHero);
  return [
    el("div", "head", el("h2", "", "Add a tower"), button("close", "btn small", "Close", () => show(null))),
    game.players > 1 ? el("div", "players", ...whose) : null,
    el("div", "pick", ...names.map((name) => button(`pick ${name}`, `pick-${TOWERS[name].kind}`, [el("span", "", name), el("b", "", money(TOWERS[name].cost))], () => pick(name)))),
  ].filter(Boolean);
}

function towerDialog({ slot }) {
  const tower = game.towers.find((t) => t.slot === slot);
  if (!tower) return null;
  const { paths } = TOWERS[towerName(slot)];
  const rows = paths.map((path, i) => {
    const to = tower.tiers.map((t, j) => (j === i ? t + 1 : t));
    const upgrade = path[tower.tiers[i]];
    const label = !upgrade ? "Path finished" : validTiers(to) ? [el("span", "", upgrade[0]), el("b", "", money(upgrade[1]))] : "Path closed";
    const node = button(`path ${i}`, "btn", label, () => act(`Upgraded ${slot} to ${to.join("-")}`, { towers: withTower(game.towers, slot, to, game.round) }));
    node.disabled = !upgrade || !validTiers(to);
    return el("li", "", el("span", "", ["Top", "Middle", "Bottom"][i]), node);
  });
  const remove = () => {
    show(null);
    act(`Removed ${slot}`, { towers: game.towers.filter((t) => t !== tower) });
  };
  return [
    el("div", "head", badge(slot, tower.tiers), el("h2", "", tower.mate ? `${slot} (${mateName(tower.mate).toLowerCase()})` : slot), button("close", "btn small", "Close", () => show(null))),
    rows.length ? el("ul", "paths", ...rows) : el("p", "", `Placed in round ${tower.since}, so about level ${heroLevel(tower, game.round, game.players)} now. The checks count what this hero's normal attacks can hit at that level.`),
    el("div", "head", el("span", "soft", `${money(priceOf(slot, null, tower.tiers))} spent on it`), button("remove", "btn small", "Added by mistake", remove)),
  ];
}

function show(next) {
  open = next;
  render();
}

let shownUndo = null;

function toast() {
  if (!game.undo) return [];
  const { at, stays } = game.undo;
  if (at !== shownUndo && !stays) setTimeout(() => game.undo?.at === at && overlay.update({ undo: null }), 8000);
  shownUndo = at;
  return [
    el("span", "", game.undo.text),
    button("undo", "btn small", "Undo", () => overlay.update({ towers: game.undo.towers, undo: null })),
    button("dismiss", "btn small", "Dismiss", () => overlay.update({ undo: null })),
  ];
}

/** Redraws a part only when it changed, so scrolling and focus survive cash updates. */
function fill(id, nodes) {
  const part = byId(id);
  const html = nodes.map((n) => n.outerHTML).join("");
  const focused = part.contains(document.activeElement) ? document.activeElement.dataset.key : null;
  const list = (from) => from.querySelector(".plan, .runs, .ahead");
  const scrolled = list(part)?.scrollTop ?? 0;
  // What a list should start at: the next step of the run, or this round.
  const start = part.querySelector(".next, .now")?.textContent;
  // Handlers close over the game, so new nodes go in even when the text is the same.
  if (part.innerHTML === html && part.game === game) return;
  part.game = game;
  part.replaceChildren(...nodes);
  const first = part.querySelector(".next, .now");
  if (first && first.textContent.slice(0, 30) !== start?.slice(0, 30)) list(part).scrollTop = Math.max(0, first.offsetTop - list(part).offsetTop - 80);
  else if (list(part)) list(part).scrollTop = scrolled;
  if (focused) part.querySelector(`[data-key="${CSS.escape(focused)}"]`)?.focus();
}

// A redraw between mouse down and up would swallow the click.
let pressed = false;
let waiting = false;

function render() {
  if (pressed) {
    waiting = true;
    return;
  }
  const build = lockedBuild(game);
  const steps = planSteps(game);
  const cash = cashNow(game);
  fill("bar", bar());
  fill("top", top(build, steps, cash));
  fill("do", doNow(steps, cash));
  fill("checks", checks());
  fill("towers", towers());
  fill("plan", build ? plan(build, steps) : runs());
  fill("rounds", rounds());
  fill("toast", toast());
  const content = open && (open.add ? addDialog(open) : towerDialog(open));
  const dialog = byId("dialog");
  fill("dialog", content || []);
  if (content && !dialog.open) dialog.showModal();
  if (!content && dialog.open) dialog.close();
}

byId("dialog").addEventListener("close", () => (open = null));
addEventListener("pointerdown", () => (pressed = true));
for (const end of ["pointerup", "pointercancel"]) {
  addEventListener(end, () => setTimeout(() => {
    pressed = false;
    if (waiting) {
      waiting = false;
      render();
    }
  }));
}

overlay.onGame((next) => {
  game = next;
  render();
});
render();
