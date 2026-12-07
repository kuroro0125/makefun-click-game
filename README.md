# TIDEMAIL — Pippa's Last Delivery

**Scope:** 15 scenes · 11 items · 9 objectives and a dozen puzzle beats · 12 collectible moonmoths · 4+ HUD systems (top objective bar, verb bar, satchel inventory, journal, harbour map) · localStorage saves · free-explore mode after the ending.

[![best point-and-click game](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/kuroro0125/makefun-click-game/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/kuroro0125/makefun-click-game/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

## The story

One rainy night, the moon-bell of the harbour lighthouse falls silent and the light goes out. Pippa — a fox-hooded courier in a yellow rain cloak, and the last courier on duty — is handed one sealed parcel that must reach the lighthouse keeper before dawn. Cross the town, mend what the storm broke, talk the harbour folk into helping, ride the ferry to the far shore, and climb to the lamp room. What is inside the parcel is the night's last secret.

## How to play

- **Verbs:** arm **Look / Take / Use / Talk** in the verb bar (bottom left), then click a hotspot in the scene. Look is safe everywhere; Talk opens branching conversations.
- **Inventory:** the satchel tray (bottom right) holds up to 10 items. Click an item to select it ("With: …"), then click a hotspot to use it there — or click a **second item** to combine the two.
- **Journal:** the Journal button (top right) tracks every objective, your moonmoth count and delivery completion %. It also sells **hints for 1 moonmoth** each — one per objective.
- **Map:** the Map button opens a hand-drawn harbour chart: visited places glow amber, your current scene is ringed, and any visited place can be clicked to walk straight there. After the ending, **free-explore mode** opens the whole harbour.
- **Moonmoths:** 12 pale moths hide in lamplight, eaves and bell-ropes across all 15 scenes. They are optional, but they pay for hints and set your harbour rank at the ending.
- **Saving:** progress is kept in localStorage; Continue resumes your night from the title screen.

## Controls at a glance

| Input | Action |
| --- | --- |
| Click a verb chip (Look / Take / Use / Talk) | Arm that verb for the next hotspot click |
| Click a hotspot | Apply the armed verb (or use the selected item on it) |
| Click a satchel item | Select it ("With: …"); click again to put it back |
| Click a second satchel item while one is selected | Try to combine the two items |
| Click dialogue text | Advance the typewriter line |
| Click a choice row | Answer in a branching conversation |
| Journal / Map buttons (top right) | Open the journal or the harbour map |
| ♪ button (top right) | Mute / unmute sound and ambience |
| Click a lit map node (free explore only) | Travel straight to that scene |

## File structure

```
game/
  index.html            entry page
  src/
    main.js             boot, game loop, screen routing
    engine/             input, hotspots, dialogue engine, save/load
    data/               objectives, items, scene definitions
    art/                scene painters, character portraits, item icons
    ui/                 top bar, verb bar, inventory, dialogue box,
                        journal panel, map overlay, title & ending screens
    audio/              synthesized SFX and looped music-box ambience (WebAudio, no samples)
    meta/               moonmoth bookkeeping, completion maths, screenshot seeds
```

Everything is vanilla JavaScript ES modules on a single 1280×800 canvas — no build step, no dependencies. Just serve the folder and open `game/index.html`.

Built for the make.fun best point-and-click bounty.
