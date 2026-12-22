const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("overlay", {
  findGame: () => ipcRenderer.invoke("find-game"),
  moveTo: (x, y) => ipcRenderer.send("move-to", x, y),
  onNudge: (run) => ipcRenderer.on("nudge", (_event, by) => run(by)),
  onMoving: (run) => ipcRenderer.on("moving", (_event, on) => run(on)),
});
