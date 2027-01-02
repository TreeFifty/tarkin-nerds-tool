<img src="logo.png" alt="TN logo" width="120">

# Tarkin Nerds Tool

**Made by [TreeFifty](https://github.com/TreeFifty)**

© 2026-2027 TreeFifty. All rights reserved. See [COPYRIGHT.md](COPYRIGHT.md).

A free, fan-made companion app for **Escape from Tarkov**. It shows where you are, where your tasks are, how to get out, what to keep and what your loot is worth. Works for PvP and PvE.

### [⬇ Download for Windows](../../releases/latest)

Get **Tarkin-Nerds-Tool-Setup.exe** from the newest release and run it.

### [💬 Join our Discord](https://discord.gg/H3chcuteDF)

Find a squad, get help, ask for features and see what's new.

### [🌐 Website](https://treefifty.github.io/tarkin-nerds-tool/)

![The app in action: your spot, a route, your friends, the minimap and a gun build](screenshots/demo.gif)

![Your position on Customs, with your tasks, your exits and a route to one of them](screenshots/map.png)

## What it does

**Shows where you are.** Press your screenshot key in a raid and the map jumps to your exact spot, on the right floor.

**Tracks your tasks.** Your map and your active tasks come from Tarkov's log files by themselves. Click a task or an exit and you get a route to it. There's a Kappa tracker too. **Bring this** lists the keys and items your tasks on that map need, so you don't forget them at home.

**Puts a minimap over your game.** It stays centered on you and turns with you. Pick a corner, lock it in place, make it see-through, and have it square or round. When your raid is over it goes away, and it comes back when the next one loads.

<img src="screenshots/minimap.png" width="340" alt="The minimap, with a route, two exits and two friends"> <img src="screenshots/minimap-round.png" width="300" alt="The round minimap, with the way you walked">

**Remembers the way you walked.** Every screenshot adds a point to your path on the map, with the time. Click a point and you get the way back to it. **My path** turns it on or off.

**Shows your friends.** One of you makes a code, the others type it in. You see each other on the map, and your friends' tasks stand in the list next to it, with their names. A task you share gets its own color. Right-click the map to **ping** a spot for them: Meet here, Enemy, Loot or Look here. Add someone to your **friends list** once, and after that you see when they're online and invite them to your map with one click. If you die, a skull shows them where you were last seen.

**Shows up in Discord.** Switch it on in Settings, and your friends see the map you're on and how many tasks you have open under your name.

**Picks the best map.** It compares the open tasks of everyone you're playing with, or only yours, and tells you where you get the most done.

![Two friends on the map, with pings, a skull where a friend died and the tasks you have in common in orange](screenshots/friends.png)

![The Friends page, with who's online and the best map for everyone](screenshots/friends-page.png)

**Tells you what to keep.** The keep list has every item your tasks and your hideout still need. Count what you have, and it tells you what's missing.

![The keep list](screenshots/keep.png)

**Ticks task steps for you.** Share your game screen, and when Tarkov says a step is done, the app ticks it. It's only marked as done this raid. When you're out, it asks if you made it, and unticks what you lost if you didn't.

**Counts your progress.** Open a task in Tarkov while you share your screen, and the app reads how far you are, like 4 of 5 Scavs.

**Tells you which key you need.** A task that needs a key says so at the top, with the key's name. It works the other way too: search for a key, like 314, and see which task it's for.

**Spots what you need while you loot.** Share your game screen, and when you open a container with something from your keep list, the app plays a sound and shows it on the minimap. It counts what you pick up too, so once you have enough, it stops telling you.

**Keeps your numbers up to date.** While you share your screen, open your hideout, your skills or your character overview in Tarkov, and the app reads your hideout levels, skill levels, level and XP.

**Shows which ammo beats which armor.** Pick your gun and see every round for it, from best to worst, with the price and who sells it.

**Builds your gun.** Pick any gun and get the parts for the lowest recoil, the best all-round build, the fastest handling or the best value, with the stats, the price and who sells each part. Every Gunsmith task has a list of parts that passes it, too. The builds are worked out from the game's own part data.

![The best all-round build for the M4A1, with every part, its price and who sells it](screenshots/builds.png)

![A build that passes a Gunsmith task](screenshots/gunsmith.png)

![The ammo chart](screenshots/ammo.png)

**Remembers your own spots.** Right-click the map to pin a stash, loot or a danger spot. You can send your pins to friends.

**Knows what things are worth.** Flea and trader prices for PvP and PvE, the best place to sell, what to pick up, quick flips and hideout crafts. Star an item to follow its price.

![The price page](screenshots/prices.png)

**Tracks your level and skills.** How much XP to the next level, which skill to raise next, and how.

![The character page](screenshots/character.png)

**Gives you tips.** Over 100 short ones about money, fighting, staying alive and every map. You can turn them off.

**Looks how you want.** Dark, light, any color, Christmas or New Year, or the Tree's, Marlo and Shelby themes. Or make your own theme from a photo.

![Six of the looks. The one at the top right was made from a picture](screenshots/themes.png)

**Lets you choose.** Don't want it to do something by itself? The switches are in Settings, in groups, with a search.

![The settings](screenshots/settings.png)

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
| Ctrl + Alt + P | Call your friends to your last spot |

## What it reads, and what it doesn't

- It reads the **names** of your Tarkov screenshots (Tarkov writes your position into them), Tarkov's **log files**, which **key** takes screenshots, and your **screen** if you choose to share it.
- It does **not** read the game's memory, change game files, or press keys for you.
- Nothing leaves your PC, except your name, map, spot, pings, invites, open tasks and where you died while you use Friends, the pins you send them, that you're online (only for friends on your list, and you can turn it off), and your account number if you press **Get my numbers**. If you switch on the Discord status, Discord gets your map and how many tasks are open.
- Friends connect straight to each other, so they could see your internet address. Only give your code to people you trust.

**Not made or approved by Battlestate Games.** Nobody can promise how the game's anti-cheat treats any extra program, so use it at your own risk.

## Good to know

- Your position is exact at the moment of a screenshot. Between screenshots the app can estimate it from your shared screen, but that's a rough guess.
- Prices are as fresh as [tarkov.dev](https://tarkov.dev). The app checks for new ones every 2 minutes while the page is open.
- Lots of screenshots piling up? A switch in Settings moves them to the Recycle Bin every time you close the app.
- Loot alerts read the small item names off your shared screen, so they can miss one. Tarkov has to be in English.
- Some networks block direct connections between friends. The app tells you when that happens.
- The screenshots here show example data, with prices from October 2026.

## Found a problem?

Tell us in the [Discord](https://discord.gg/H3chcuteDF), or open an [issue](../../issues) and add a screenshot. Say which map you were on and what you expected.

## Credits

- **Map drawings:** [tarkov-dev-svg-maps](https://github.com/the-hideout/tarkov-dev-svg-maps) by Shebuka and contributors, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The colors were changed, and the changed drawings stay under the same license. They may not be used commercially or in cheats.
- **The Labyrinth and Icebreaker:** maps by [RE3MR](https://reemr.se), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), cut out and placed deck by deck. The place names on Terminal are from his map too. The changed drawings stay under the same license.
- **End of the Line:** floor plan from [Tarkov Raidbook](https://github.com/Mhawon/Tarkov-Raidbook), © 2026 Mhawon, MIT License
- **Tasks, exits, keys and prices:** [tarkov.dev](https://tarkov.dev)
- **Story chapters:** the [Escape from Tarkov Wiki](https://escapefromtarkov.fandom.com), CC BY-NC-SA
- **Some landmark positions:** © 2019 Oskar Risberg, MIT License
- **Text reader:** [tesseract.js](https://github.com/naptha/tesseract.js), Apache License 2.0
- **Built with:** [Electron](https://www.electronjs.org)

Made by [TreeFifty](https://github.com/TreeFifty). This app is free and stays free. Escape from Tarkov is a trademark of Battlestate Games.
