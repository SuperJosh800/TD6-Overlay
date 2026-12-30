import { app, BrowserWindow, desktopCapturer, globalShortcut, ipcMain, Menu, screen, shell, Tray } from "electron";
import updater from "electron-updater";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const GAME_TITLES = ["BloonsTD6", "BloonsTD6-Epic"];
const SIZE = { width: 330, height: 600 };
const here = import.meta.dirname;
const positionFile = path.join(app.getPath("userData"), "position.json");
const gameFile = path.join(app.getPath("userData"), "game.json");

let win;
let page;
let tray;
let moving = false;

/** Where the overlay was left, unless that monitor is gone; else under the lives and cash. */
function startPosition() {
  try {
    const { x, y } = JSON.parse(readFileSync(positionFile, "utf8"));
    const onScreen = screen.getAllDisplays().some(({ bounds: b }) =>
      x > b.x - SIZE.width / 2 && x < b.x + b.width - SIZE.width / 2 && y >= b.y && y < b.y + b.height - 100);
    if (onScreen) return { x, y };
  } catch {
    // Not moved yet.
  }
  const { bounds } = screen.getPrimaryDisplay();
  return { x: bounds.x + 30, y: bounds.y + 90 };
}

// Both windows show this game and change it through "update"; see advice.js for its fields.
let game = { round: 6, cash: null, status: "", players: 1, build: null, handed: {}, towers: [], undo: null };
try {
  game = { ...game, ...JSON.parse(readFileSync(gameFile, "utf8")), cash: null, undo: null };
} catch {
  // First start.
}

function updateGame(change) {
  game = { ...game, ...change };
  // The game gives you the towers of teammates who leave.
  if (change.players) game.towers = game.towers.map((t) => (t.mate < game.players ? t : { ...t, mate: 0 }));
  writeFileSync(gameFile, JSON.stringify({ round: game.round, players: game.players, build: game.build, handed: game.handed, towers: game.towers }));
  for (const w of [win, page]) w?.webContents.send("game", game);
}

// Another monitor than the overlay's, for the side page.
const spareDisplay = () => screen.getAllDisplays().find((d) => d.id !== screen.getDisplayMatching(win.getBounds()).id);

function openPage() {
  if (page) {
    if (page.isMinimized()) page.restore();
    page.focus();
    return;
  }
  const spare = spareDisplay();
  const { workArea } = spare ?? screen.getDisplayMatching(win.getBounds());
  const width = Math.min(1440, workArea.width);
  const height = Math.min(860, workArea.height);
  page = new BrowserWindow({
    // Next to the overlay when they share a monitor: the overlay stays on top of everything.
    x: workArea.x + Math.round((workArea.width - width) / (spare ? 2 : 1)),
    y: workArea.y + Math.round((workArea.height - height) / 2),
    width,
    height,
    minWidth: 720,
    minHeight: 480,
    title: "TD6 Overlay",
    backgroundColor: "#141210",
    autoHideMenuBar: true,
    webPreferences: { preload: path.join(here, "preload.cjs") },
  });
  page.on("closed", () => (page = null));
  page.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) shell.openExternal(url);
    return { action: "deny" };
  });
  page.loadFile(path.join(here, "page.html"));
}

function togglePage() {
  if (page?.isFocused()) page.close();
  else openPage();
}

// Clicks pass through to the game except while the overlay is being moved.
function setMoving(on) {
  moving = on;
  win.setIgnoreMouseEvents(!on);
  win.setFocusable(on);
  win.webContents.send("moving", on);
  if (!on) {
    const [x, y] = win.getPosition();
    writeFileSync(positionFile, JSON.stringify({ x, y }));
  }
}

function toggleShown() {
  if (win.isVisible()) win.hide();
  else win.showInactive();
}

// exit, not quit: a second copy would otherwise start up far enough to try to take the hotkeys.
if (!app.requestSingleInstanceLock()) app.exit();

app.whenReady().then(() => {
  win = new BrowserWindow({
    ...SIZE,
    ...startPosition(),
    frame: false,
    transparent: true,
    resizable: false,
    hasShadow: false,
    focusable: false,
    skipTaskbar: true,
    show: false,
    webPreferences: { preload: path.join(here, "preload.cjs"), backgroundThrottling: false },
  });
  win.setAlwaysOnTop(true, "screen-saver");
  win.setIgnoreMouseEvents(true);
  win.once("ready-to-show", () => {
    win.showInactive();
    // With one monitor it would cover the game, so it waits for Ctrl+F10.
    if (spareDisplay()) openPage();
  });
  win.on("closed", () => app.quit());
  win.loadFile(path.join(here, "overlay.html"));

  ipcMain.handle("find-game", async () => {
    const windows = await desktopCapturer.getSources({ types: ["window"], thumbnailSize: { width: 0, height: 0 } });
    return windows.find((w) => GAME_TITLES.includes(w.name))?.id ?? null;
  });

  // SIZE is passed every time because Windows display scaling can otherwise grow the window as it moves.
  ipcMain.on("move-to", (_event, x, y) => win.setBounds({ x, y, ...SIZE }));

  ipcMain.handle("get-game", () => game);
  ipcMain.on("update", (_event, change) => updateGame(change));
  const nudge = (by) => win.webContents.send("nudge", by);
  ipcMain.on("nudge", (_event, by) => nudge(by));

  const actions = [
    ["Control+F6", "Show or hide", toggleShown],
    ["Control+F7", "Move", () => setMoving(!moving)],
    ["Control+F8", "Round back", () => nudge(-1)],
    ["Control+F9", "Round forward", () => nudge(1)],
    ["Control+F10", "Side page", togglePage],
    ["Control+F11", "Bought the next step", () => win.webContents.send("bought")],
  ];
  for (const [keys, label, run] of actions) {
    if (!globalShortcut.register(keys, run)) console.warn(`${keys} (${label}) is taken by another program; use the tray icon.`);
  }

  tray = new Tray(path.join(here, "tray.png"));
  tray.setToolTip("TD6 Overlay");
  tray.setContextMenu(Menu.buildFromTemplate([
    ...actions.map(([keys, label, run]) => ({ label: `${label} (${keys.replace("Control", "Ctrl")})`, click: run })),
    { type: "separator" },
    { label: "Quit", click: () => app.quit() },
  ]));

  // Downloads a newer release in the background and installs it when you quit. Does nothing under `npm start`.
  updater.autoUpdater.checkForUpdatesAndNotify().catch((error) => console.warn("Couldn't check for updates:", error.message));
});
