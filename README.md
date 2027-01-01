# Tarkin Nerds Tool

**Made by [TreeFifty](https://github.com/TreeFifty)**

A free, fan-made companion app for **Escape from Tarkov**. It shows where you are, where your tasks are, how to get out, and what your loot is worth. Works for PvP and PvE.

### [⬇ Download for Windows](../../releases/latest)

Get **Tarkin-Nerds-Tool-Setup.exe** from the newest release and run it.

![Your position on Customs, with your tasks, your exits and a route to one of them](screenshots/map.png)

## What it does

**Shows where you are.** Press your screenshot key in a raid and the map jumps to your exact spot, on the right floor.

**Tracks your tasks.** Your map and your active tasks come from Tarkov's log files by themselves. Click a task or an exit and you get a route to it. There's a Kappa tracker too.

**Puts a minimap over your game.** It stays centered on you and turns with you. Pick a corner, lock it in place, and make it see-through if you like.

<img src="screenshots/minimap.png" width="340" alt="The minimap, with a route, two exits and two friends">

**Shows your friends.** One of you makes a code, the others type it in. You see each other on the map, and each other's tasks. A task you share gets its own color.

![Two friends on the map, with the tasks you have in common in orange](screenshots/friends.png)

**Knows what things are worth.** Flea and trader prices for PvP and PvE, the best place to sell, what to pick up, quick flips and hideout crafts. Star an item to follow its price.

![The price page](screenshots/prices.png)

**Tracks your level and skills.** How much XP to the next level, which skill to raise next, and how.

![The character page](screenshots/character.png)

**Gives you tips.** Over 100 short ones about money, fighting, staying alive and every map. You can turn them off.

**Looks how you want.** Dark, light, any color, Christmas or New Year.

![Four of the looks](screenshots/themes.png)

## Getting started

1. Run the installer. Windows may say **"Windows protected your PC"**, because the app isn't signed. Click **More info**, then **Run anyway**.
2. The app looks for your Tarkov folders by itself. If it can't find them, you can choose them.
3. In Tarkov, open **Settings**, then **Controls**, and set the screenshot key to a key you don't use. The standard Print Screen often does nothing until you set it again.
4. In a raid, press that key. The map shows where you are.

Not showing you? Click **Not showing you?** above the map. It tells you what's wrong.

For the minimap over the game, set Tarkov's screen mode to **Borderless**.

| Keys | What they do |
|---|---|
| Ctrl + Alt + M | Show or hide the minimap |
| Ctrl + Alt + L | Lock or unlock it |
| Ctrl + Alt + T | See-through or solid |

## What it reads, and what it doesn't

- It reads the **names** of your Tarkov screenshots (Tarkov writes your position into them), Tarkov's **log files**, which **key** takes screenshots, and your **screen** if you choose to share it.
- It does **not** read the game's memory, change game files, or press keys for you.
- Nothing leaves your PC, except your name, map, spot and open tasks while you use Friends, and your account number if you press **Get my numbers**.
- Friends connect straight to each other, so they could see your internet address. Only give your code to people you trust.

**Not made or approved by Battlestate Games.** Nobody can promise how the game's anti-cheat treats any extra program, so use it at your own risk.

## Good to know

- Your position is exact at the moment of a screenshot. Between screenshots the app can estimate it from your shared screen, but that's a rough guess.
- Prices are as fresh as [tarkov.dev](https://tarkov.dev). The app checks for new ones every 2 minutes while the page is open.
- Some networks block direct connections between friends. The app tells you when that happens.
- The screenshots here show example data, with prices from October 2026.

## Found a problem?

Open an [issue](../../issues) and add a screenshot. Say which map you were on and what you expected.

## Credits

- **Map drawings:** [tarkov-dev-svg-maps](https://github.com/the-hideout/tarkov-dev-svg-maps) by Shebuka and contributors, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The colors were changed, and the changed drawings stay under the same license. They may not be used commercially or in cheats.
- **Tasks, exits, keys and prices:** [tarkov.dev](https://tarkov.dev)
- **Story chapters:** the [Escape from Tarkov Wiki](https://escapefromtarkov.fandom.com), CC BY-NC-SA
- **Some landmark positions:** © 2019 Oskar Risberg, MIT License
- **Text reader:** [tesseract.js](https://github.com/naptha/tesseract.js), Apache License 2.0
- **Built with:** [Electron](https://www.electronjs.org)

Made by [TreeFifty](https://github.com/TreeFifty). This app is free and stays free. Escape from Tarkov is a trademark of Battlestate Games.
