# TD6 Overlay

An always-on-top overlay for **CHIMPS** in Bloons TD 6 on Windows. It has two windows:

- **The overlay** sits on the game and stays small: what to buy next, the next dangerous round, this round and the next three, and a warning when nothing you own hits camo, lead or DDTs that are about to come.
- **The side page** has the detail. It opens by itself on a second monitor; with one monitor, press Ctrl+F10.

It reads the round from the `24/100` counter and your cash from the top of the game window. It doesn't change the game, read its memory or press anything.

## Website or app

- **[The website](https://btd6.joshconetta.dev/)** is the side page, with nothing to install. In a browser on the computer you play on, press **Read my game** and pick the BTD6 window, and the round and cash fill in. On a phone, change the round yourself. A website can't draw over the game, so it has no overlay.
- **The app** below has the overlay too, finds the game by itself and has the hotkeys.

Each keeps its own game, so what you enter in one doesn't show in the other.

## Install the app

Download [TD6-Overlay-Setup.exe](https://github.com/SuperJosh800/TD6-Overlay/releases/latest/download/TD6-Overlay-Setup.exe) and run it. The installer isn't signed, so Windows may warn you: choose **More info**, then **Run anyway**.

The app checks for a new version each time it starts, downloads it in the background and installs it when you quit.

Start it before or after the game. If the overlay is hidden behind the game, switch the game to windowed mode.

## Controls

Clicks go through the overlay to the game. The tray icon has the same actions, plus **Quit**.

| Keys | Action |
| --- | --- |
| Ctrl+F6 | Show or hide |
| Ctrl+F7 | Start moving the overlay; drag it, then press again to finish |
| Ctrl+F8 / Ctrl+F9 | Round back / forward, if it misreads |
| Ctrl+F10 | Open the side page, or close it when it's in front |
| Ctrl+F11 | Bought the next step of your run |

After you correct the round, the overlay keeps your round until the counter shows a different one.

On the bloons, **C** is camo, **R** is regrow and **F** is fortified.

## The side page

- **Pick a run:** winning CHIMPS runs for 25 maps, all played in 2026, by [BeatbloonsBob](https://www.youtube.com/channel/UC7STrDEiS8EHo2OiKN1Fsyg), [Geek Artist Gamer](https://www.youtube.com/watch?v=4Js8efnr4dc), [BTD6 Master](https://bloon.games) and dudewzi. **Lock in** the one you're playing. The guide or video it links to shows where each tower goes.
- **Do now:** the next thing to buy, how much cash is missing and the round you'll have it, the next dangerous round, and the three steps after. **Bought it** moves on, with **Undo**.
- **Can you hit it?** checks camo, lead, camo lead and DDTs against your towers and the run, and suggests towers for a gap. It says whether a tower can hurt them at all, not whether it's strong enough. Village and Alchemist buffs count for all your towers, because the app can't see their range.
- **Your towers:** filled in by **Bought it**. Add anything else you place with **Add tower**, and click a tower to upgrade it.
- **Rounds ahead:** every round to 100, with the cash each one pays.

## Co-op

It works when only you have the app. It tells the number of players from the cash you start with; if it's wrong, click the right one under **Players** on the side page.

- Each player starts with $550, $500 or $450 with two, three or four players, and gets an equal share of what the bloons and rounds pay. The app uses your share, and heroes level on a share of the XP too.
- Every run was won by one player with all the cash, so share it: in **The run**, click **You** next to a tower to hand it to a teammate; with three or four players, click again for the next teammate. It then shows when they can afford it. Press **Bought it** in that row when they have.
- If a teammate places something else, add it with **Add tower** and pick the teammate, so the checks count it.

The app can't see your teammates' cash or towers. Their cash is worked out from what you enter, less anything they send you. With more than one teammate it can't tell who sent it, so it takes an equal part from each. When one sends another cash, it can't see that at all.

## New games

Going back to the first rounds clears your towers for a new game, with **Undo**. The run stays locked in.

To add your own run, copy one in `src/builds.js` and change its steps.

## Limits

- It only follows games that end at round 100: CHIMPS and Impoppable. Modes that end earlier are ignored, and custom challenges with different rounds will show the wrong bloons.
- The rounds come from the game's default round set, as exported by [BTD6 API Explorer](https://github.com/HalfHydra/BTD6-API-Explorer). If an update changes them, edit `src/rounds.js`.
- Prices and what each tower can hit are from version 58, as exported by [btd6-tech-wiki](https://github.com/Antonzlo/btd6-tech-wiki), in `src/towers.js`. Version 58.2, from December 2026, didn't change them. The older runs are from February 2026, so balance changes can make a step weaker or stronger than it was.
- Hero levels assume a Beginner map; heroes level faster on harder ones. The checks count a hero's own attacks, not abilities or the buffs it gives other towers.
- It doesn't count discounts, such as Monkey Commerce or the stalls on One Two Tree, so a step can be ready earlier than it says.
- Some players only gave the order of their purchases. Those runs show the round you can afford a step, not the round the player bought it.
- The warnings and advice are in `src/threats.js`.

## Develop

Needs [Node.js](https://nodejs.org) 22.12 or newer.

```sh
git clone https://github.com/SuperJosh800/TD6-Overlay
cd TD6-Overlay
npm install
npm start
```

Every push to `main` builds the installer, checks that the app starts, publishes it as a new release, which installed copies then update to, and updates the website. Pull requests run the same build without publishing. The website is `src/index.html` on GitHub Pages. See `.github/workflows/release.yml`.

### Website setup (once)

1. In [GitHub Pages settings](https://github.com/SuperJosh800/TD6-Overlay/settings/pages), select **GitHub Actions** as the source and save `btd6.joshconetta.dev` as the custom domain before pointing DNS at GitHub.
2. In Cloudflare DNS for `joshconetta.dev`, add a **DNS only** CNAME named `btd6` pointing to `superjosh800.github.io` (no path).
3. Once GitHub issues the certificate, enable **Enforce HTTPS**. Browsers require HTTPS for screen sharing.
