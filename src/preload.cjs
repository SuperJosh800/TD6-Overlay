const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("overlay", {
  findGame: () => ipcRenderer.invoke("find-game"),
  moveTo: (x, y) => ipcRenderer.send("move-to", x, y),
  getGame: () => ipcRenderer.invoke("get-game"),
  update: (change) => ipcRenderer.send("update", change),
  nudge: (by) => ipcRenderer.send("nudge", by),
  onGame: (run) => ipcRenderer.on("game", (_event, game) => run(game)),
  onNudge: (run) => ipcRenderer.on("nudge", (_event, by) => run(by)),
  onBought: (run) => ipcRenderer.on("bought", () => run()),
  onMoving: (run) => ipcRenderer.on("moving", (_event, on) => run(on)),
});
