// The website's stand-in for the app: keeps the game in this browser and reads a window you share.
import { changeGame, NEW_GAME, saveText } from "./game.js";

let game = { ...NEW_GAME, ...JSON.parse(localStorage.getItem("game") ?? "{}") };
let stream = null;
const listeners = [];
let nudged;

function update(change) {
  game = changeGame(game, change);
  localStorage.setItem("game", saveText(game));
  for (const run of listeners) run(game);
}

async function readGame() {
  if (stream) {
    // Stopping a track yourself fires no event; the tracker sees that it ended.
    stream.getTracks().forEach((track) => track.stop());
    return;
  }
  try {
    stream = await navigator.mediaDevices.getDisplayMedia({ audio: false, video: { displaySurface: "window", frameRate: 5 } });
  } catch {
    // You closed the browser's window picker.
    return;
  }
  update({ reading: true });
  try {
    const { watch } = await tracker;
    await watch(stream);
  } finally {
    stream = null;
    update({ reading: false });
  }
}

globalThis.overlay = {
  web: true,
  // Phones can't share a screen with a website.
  readGame: navigator.mediaDevices?.getDisplayMedia ? readGame : null,
  getGame: () => game,
  update,
  nudge: (by) => nudged?.(by),
  onGame: (run) => listeners.push(run),
  onNudge: (run) => (nudged = run),
};

// It needs the object above, so it can't be a normal import.
const tracker = import("./tracker.js");
