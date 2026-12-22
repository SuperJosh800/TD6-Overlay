import { app, BrowserWindow, desktopCapturer, globalShortcut, ipcMain, Menu, screen, Tray } from "electron";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const GAME_TITLES = ["BloonsTD6", "BloonsTD6-Epic"];
const SIZE = { width: 330, height: 600 };
const here = import.meta.dirname;
const positionFile = path.join(app.getPath("userData"), "position.json");

let win;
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
  win.once("ready-to-show", () => win.showInactive());
  win.on("closed", () => app.quit());
  win.loadFile(path.join(here, "overlay.html"));

  ipcMain.handle("find-game", async () => {
    const windows = await desktopCapturer.getSources({ types: ["window"], thumbnailSize: { width: 0, height: 0 } });
    return windows.find((w) => GAME_TITLES.includes(w.name))?.id ?? null;
  });

  // SIZE is passed every time because Windows display scaling can otherwise grow the window as it moves.
  ipcMain.on("move-to", (_event, x, y) => win.setBounds({ x, y, ...SIZE }));

  const actions = [
    ["Control+F6", "Show or hide", toggleShown],
    ["Control+F7", "Move", () => setMoving(!moving)],
    ["Control+F8", "Round back", () => win.webContents.send("nudge", -1)],
    ["Control+F9", "Round forward", () => win.webContents.send("nudge", 1)],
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
});
