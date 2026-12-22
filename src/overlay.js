import { readRound } from "./reader.js";
import { bloonsIn, FIRST_ROUND, LAST_ROUND } from "./rounds.js";
import { THREATS } from "./threats.js";

const ROUNDS_AHEAD = 5;
const THREATS_AHEAD = 2;
const SOON = 3;
const READ_EVERY_MS = 1000;

const MOAB_CLASS = ["Moab", "Bfb", "Zomg", "Ddt", "Bad"];
const MOD_LETTERS = { Camo: "C", Regrow: "R", Fortified: "F" };

let round = FIRST_ROUND;
// The last two reads of the screen agreed on this round.
let confirmed = null;
let previousRead = null;
// A misread the player corrected: skipped until the screen reads as something else.
let rejected = null;
let connected = false;
let moving = false;

const byId = (id) => document.getElementById(id);

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  node.className = className;
  node.append(...children);
  return node;
}

function bloonChip({ count, type, mods }) {
  const big = MOAB_CLASS.includes(type);
  const icon = big ? el("span", `blimp ${type}`, type.toUpperCase()) : el("span", `bloon ${type}`);
  const badges = mods.map((mod) => el("span", `mod ${mod}`, MOD_LETTERS[mod]));
  const chip = el("span", "chip", icon, ...badges, `×${count}`);
  chip.title = [...mods, type].join(" ");
  return chip;
}

function roundRow(n) {
  const kind = [n === round ? "now" : "", THREATS.some((t) => t.round === n) ? "threat" : ""].join(" ");
  return el("div", `round ${kind}`, el("span", "number", String(n)), el("span", "bloons", ...bloonsIn(n).map(bloonChip)));
}

function threatCard({ round: at, title, need }) {
  const away = at - round;
  const when = away === 0 ? "Now" : away === 1 ? "Next round" : `In ${away} rounds`;
  return el("div", `card ${away <= SOON ? "soon" : ""}`,
    el("div", "when", `${when} · Round ${at}`), el("div", "title", title), el("div", "need", need));
}

function statusText() {
  if (moving) return "Drag to move, then press Ctrl+F7";
  if (!connected) return "Looking for the BTD6 window…";
  if (confirmed === null) return "Waiting for a round out of 100";
  return confirmed === round ? "Reading the round from the game" : "Round set by hand";
}

function render() {
  const last = Math.min(round + ROUNDS_AHEAD, LAST_ROUND);
  const upcoming = Array.from({ length: last - round + 1 }, (_, i) => round + i);
  byId("threats").replaceChildren(...THREATS.filter((t) => t.round >= round).slice(0, THREATS_AHEAD).map(threatCard));
  byId("rounds").replaceChildren(...upcoming.map(roundRow));
  byId("status").textContent = statusText();
  document.body.classList.toggle("moving", moving);
}

function onRead(read) {
  // One read can catch the counter mid-change, so a round needs two in a row.
  if (read !== null && read === previousRead) {
    confirmed = read;
    if (read !== rejected) {
      rejected = null;
      round = Math.max(read, FIRST_ROUND);
    }
    render();
  }
  if (read !== null) previousRead = read;
}

overlay.onNudge((by) => {
  round = Math.min(LAST_ROUND, Math.max(FIRST_ROUND, round + by));
  rejected = confirmed;
  render();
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
  render();
  while (track.readyState === "live") {
    const { videoWidth: width, videoHeight: height } = video;
    // The top strip holds the counter, with room for a title bar in windowed mode.
    const strip = Math.round(height * 0.12);
    if (strip > 0) {
      canvas.width = width;
      canvas.height = strip;
      context.drawImage(video, 0, 0);
      onRead(readRound(context.getImageData(0, 0, width, strip), Math.min(width / 1920, height / 1080)));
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
    render();
    await wait(3000);
  }
}

render();
run();
