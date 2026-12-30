import { defenceChecks, nextStep, planSteps, START_CASH } from "./advice.js";
import { readHud } from "./reader.js";
import { FIRST_ROUND, LAST_ROUND } from "./rounds.js";
import { THREATS } from "./threats.js";
import { buy, el, money, newGame, roundRow, towerText, when } from "./view.js";

const ROUNDS_AHEAD = 3;
const SOON = 3;
// Missing camo, lead or DDT cover shows here this many rounds before it's needed.
const GAP_WARNING = 5;
const READ_EVERY_MS = 1000;

let game = await overlay.getGame();
// The last two reads of the screen agreed on this round.
let confirmed = null;
let previous = { round: null, cash: null };
// A misread the player corrected: skipped until the screen reads as something else.
let rejected = null;
let connected = false;
// Whether this game's starting cash, which gives away the number of players, has been read.
let counted = false;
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

function statusText() {
  if (!connected) return "Looking for the BTD6 window…";
  if (confirmed === null) return "Waiting for a round out of 100";
  return confirmed === game.round || (confirmed < FIRST_ROUND && game.round === FIRST_ROUND) ? "Reading the round from the game" : "Round set by hand";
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

/** Changes the game for both windows; they draw it when it comes back through onGame. */
function update(change) {
  const before = game;
  game = { ...game, ...change };
  game.status = statusText();
  if (Object.keys(game).some((key) => game[key] !== before[key])) overlay.update({ ...change, status: game.status });
}

function onRead(read) {
  const change = {};
  // One read can catch a number mid-change, so each needs two in a row.
  if (read.cash !== null && read.cash === previous.cash) change.cash = read.cash;
  if (read.round !== null && read.round === previous.round) {
    confirmed = read.round;
    if (confirmed !== rejected) {
      rejected = null;
      change.round = Math.max(confirmed, FIRST_ROUND);
      // Back at the first rounds after playing on: you restarted.
      const restarted = change.round <= FIRST_ROUND + 2 && game.round > change.round + 2;
      if (restarted && game.towers.length) Object.assign(change, newGame(game));
    }
  }
  if (confirmed > FIRST_ROUND) counted = false;
  else if (!counted && confirmed === FIRST_ROUND && change.cash !== undefined) {
    counted = true;
    const players = Object.keys(START_CASH).find((n) => START_CASH[n] === change.cash);
    if (players) change.players = Number(players);
  }
  previous = { round: read.round ?? previous.round, cash: read.cash };
  update(change);
}

overlay.onGame((next) => {
  game = next;
  render();
});
overlay.onNudge((by) => {
  rejected = confirmed;
  update({ round: Math.min(LAST_ROUND, Math.max(FIRST_ROUND, game.round + by)) });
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

/** Reads the round once a second until the game window closes. */
async function watch(sourceId) {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: false,
    video: { mandatory: { chromeMediaSource: "desktop", chromeMediaSourceId: sourceId, maxWidth: 7680, maxHeight: 4320, maxFrameRate: 2 } },
  });
  const [track] = stream.getVideoTracks();
  const video = document.createElement("video");
  video.srcObject = stream;
  await video.play();
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });
  connected = true;
  update({});
  while (track.readyState === "live") {
    const { videoWidth: width, videoHeight: height } = video;
    // The top strip holds the counter, with room for a title bar in windowed mode.
    const strip = Math.round(height * 0.12);
    if (strip > 0) {
      canvas.width = width;
      canvas.height = strip;
      context.drawImage(video, 0, 0);
      onRead(readHud(context.getImageData(0, 0, width, strip), Math.min(width / 1920, height / 1080)));
    }
    await wait(READ_EVERY_MS);
  }
}

async function run() {
  for (;;) {
    try {
      const sourceId = await overlay.findGame();
      if (sourceId) await watch(sourceId);
    } catch (error) {
      console.error("Couldn't read the game window", error);
    }
    connected = false;
    update({ cash: null });
    await wait(3000);
  }
}

render();
run();
