# The Keeper’s Lantern

[![make.fun competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/yishidezhangjie666-sys/keepers-lantern/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/yishidezhangjie666-sys/keepers-lantern/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A storm has put out the great lamp at Gull Rock. Play as Mira, the lighthouse keeper, and get it burning before a ship reaches the rocks. Your tide log records how the lamp fits together, and Pip the gull has something to say at every step.

## Play locally

Run `node serve.ts` with Node 22.18 or newer, then open <http://127.0.0.1:8080> in desktop Chrome. The game uses local static files and synthesized audio.

- Click the room to walk or an object to approach and interact. Hover for its label and action.
- Pick up the Brass Key and Oil Flask in the room. Click an item in the kit, then click its target.
- Click the dialogue panel to reveal the full line or dismiss it.
- Press **Esc** to pause and **M** to mute, or use the buttons by the kit.

## Verify and package

Run `node tests/smoke.mjs` for the puzzle chain, dialogue memory, both outcomes, and preset state checks.

`shots.json` lists four deterministic 1280 × 800 browser preset URLs. Capture those real renders into `screenshots/` using the listed filenames. With them in place, `MAKEFUN_OUTPUT_DIR=out node main.ts` copies the game and renders, then writes `out/dossier.json`. Without the environment variable, the packager writes to `/output`.

The rank and reward badge URLs point at this repository (yishidezhangjie666-sys/keepers-lantern).
