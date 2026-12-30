import { defenceChecks, nextStep, planSteps } from "./advice.js";
import { LAST_ROUND } from "./rounds.js";
import { THREATS } from "./threats.js";
import { statusText, watch } from "./tracker.js";
import { buy, el, money, roundRow, towerText, when } from "./view.js";

const ROUNDS_AHEAD = 3;
const SOON = 3;
// Missing camo, lead or DDT cover shows here this many rounds before it's needed.
const GAP_WARNING = 5;

let game = await overlay.getGame();
let moving = false;

const byId = (id) => document.getElementById(id);

function threatCard({ round: at, title, need }) {
  return el("div", `card ${at - game.round <= SOON ? "soon" : ""}`,
    el("div", "when", `${when(at, game.round)} · Round ${at}`), el("div", "title", title), el("div", "need", need));
}

function buyCard() {
  const step = nextStep(planSteps(game));
  if (!step) return [];
  const status = step.affordable ? "Buy now" : step.at ? `Save up, ready in round ${step.at}` : `Not affordable by round 100${game.players > 1 ? " on your share" : ""}`;
  return [el("div", `buy ${step.affordable ? "ready" : ""}`,
    el("div", "when", `${status} · ${money(step.cost)}`), el("div", "title", towerText({ slot: step.slot, tiers: step.to })))];
}

function gapCards() {
  return defenceChecks(game)
    .filter((c) => c.state === "missing" && c.due - game.round <= GAP_WARNING)
    .map((c) => el("div", "gap", `Nothing hits ${c.kind === "ddt" ? "DDTs" : c.name.toLowerCase()} yet: round ${c.due}`))
    .slice(0, 1);
}

function render() {
  const last = Math.min(game.round + ROUNDS_AHEAD, LAST_ROUND);
  const upcoming = Array.from({ length: last - game.round + 1 }, (_, i) => game.round + i);
  byId("buy").replaceChildren(...gapCards(), ...buyCard());
  byId("threats").replaceChildren(...THREATS.filter((t) => t.round >= game.round).slice(0, 1).map(threatCard));
  byId("rounds").replaceChildren(...upcoming.map((n) => roundRow(n, game.round)));
  byId("status").textContent = moving ? "Drag to move, then press Ctrl+F7" : statusText();
  document.body.classList.toggle("moving", moving);
}

overlay.onGame((next) => {
  game = next;
  render();
});
overlay.onBought(() => {
  const step = nextStep(planSteps(game));
  if (step) buy(game, step);
});
overlay.onMoving((on) => {
  moving = on;
  render();
});

// The page only gets the mouse in move mode, so no check for it is needed here.
document.addEventListener("pointerdown", (down) => {
  const { clientX, clientY } = down;
  document.body.setPointerCapture(down.pointerId);
  document.body.onpointermove = (e) => overlay.moveTo(Math.round(e.screenX - clientX), Math.round(e.screenY - clientY));
});
document.addEventListener("pointerup", () => {
  document.body.onpointermove = null;
});

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Finds the game window and reads it until it closes, over and over. */
async function run() {
  for (;;) {
    try {
      const sourceId = await overlay.findGame();
      if (sourceId) {
        await watch(await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: { mandatory: { chromeMediaSource: "desktop", chromeMediaSourceId: sourceId, maxWidth: 7680, maxHeight: 4320, maxFrameRate: 2 } },
        }));
      }
    } catch (error) {
      console.error("Couldn't read the game window", error);
    }
    await wait(3000);
  }
}

render();
run();
