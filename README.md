# TD6 Overlay

An always-on-top overlay for **CHIMPS** in Bloons TD 6 on Windows. It shows the current round, the next five, and the next two dangerous rounds with what you need for each.

It reads the round from the `24/100` counter in the game window. It doesn't change the game, read its memory or press anything.

## Run it

Needs [Node.js](https://nodejs.org) 22.12 or newer.

```sh
git clone https://github.com/SuperJosh800/TD6-Overlay
cd TD6-Overlay
npm install
npm start
```

Start it before or after the game. If the overlay is hidden behind the game, switch the game to windowed mode.

## Controls

Clicks go through the overlay to the game. The tray icon has the same actions, plus **Quit**.

| Keys | Action |
| --- | --- |
| Ctrl+F6 | Show or hide |
| Ctrl+F7 | Start moving the overlay; drag it, then press again to finish |
| Ctrl+F8 / Ctrl+F9 | Round back / forward, if it misreads |

After you correct the round, the overlay keeps your round until the counter shows a different one.

On the bloons, **C** is camo, **R** is regrow and **F** is fortified.

## Limits

- It only follows games that end at round 100: CHIMPS and Impoppable. Modes that end earlier are ignored, and custom challenges with different rounds will show the wrong bloons.
- The rounds come from the game's default round set, as exported by [BTD6 API Explorer](https://github.com/HalfHydra/BTD6-API-Explorer). If an update changes them, edit `src/rounds.js`.
- The warnings and advice are in `src/threats.js`.
