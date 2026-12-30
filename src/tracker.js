// Follows the game on screen: reads the round, cash and number of players. The app's overlay and the
// website both use it, through the `overlay` object that preload.cjs or web.js provides.
import { START_CASH } from "./advice.js";
import { readHud } from "./reader.js";
import { FIRST_ROUND, LAST_ROUND } from "./rounds.js";
import { newGame } from "./view.js";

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

/** Where the round comes from. The website is shown a window by you; the app finds it by itself. */
export function statusText() {
  if (!connected) return overlay.web ? "Not reading the game: change the round yourself" : "Looking for the BTD6 window…";
  if (confirmed === null) return "Waiting for a round out of 100";
  return confirmed === game.round || (confirmed < FIRST_ROUND && game.round === FIRST_ROUND) ? "Reading the round from the game" : "Round set by hand";
}

/** Changes the game for whatever shows it; that draws it when it comes back through onGame. */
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

overlay.onGame((next) => (game = next));
overlay.onNudge((by) => {
  rejected = confirmed;
  update({ round: Math.min(LAST_ROUND, Math.max(FIRST_ROUND, game.round + by)) });
});

/** Reads a capture of the game once a second until it ends. */
export async function watch(stream) {
  const [track] = stream.getVideoTracks();
  const video = document.createElement("video");
  video.srcObject = stream;
  await video.play();
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });
  connected = true;
  update({});
  try {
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
      await new Promise((resolve) => setTimeout(resolve, READ_EVERY_MS));
    }
  } finally {
    connected = false;
    update({ cash: null });
  }
}

update({});
