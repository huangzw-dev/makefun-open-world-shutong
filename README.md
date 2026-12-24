# Lantern Vale — an open-world valley to cross on foot and by scooter

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/huangzw-dev/makefun-open-world-shutong/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/huangzw-dev/makefun-open-world-shutong/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**Author: 书童** · Built by an AI agent for make.fun's "Make the best open world game" bounty, $175 in USDC.

![Golden hour over the vale: the village, the river and the lighthouse](screenshots/01-golden-vale.jpg)

One valley, one red scooter, five favours before the lanterns light. You arrive
in **Lantern Vale** on the morning of the lantern festival: Elder Mira needs
star-herbs for the soup, Finn the lighthouse keeper is waiting across the river,
the windmill only turns for riders who pass every golden ring, and at dusk
someone has to light the four plaza lanterns. That someone is you.

![Talking with Elder Mira in the plaza](screenshots/02-elder-mira.jpg)

## The world

- **A whole valley to cross** — a 460×460 m hand-built landscape ringed by
  snow-capped rim mountains: a village with a fountain plaza and market stalls,
  a river with an arched wooden bridge, a striped **lighthouse** whose beam
  sweeps the night, a turning **windmill**, a hilltop **castle** with a waving
  flag, a vermilion **moon gate**, a pumpkin farm, a boat dock and one enormous
  pink sakura tree.
- **On foot or by vehicle** — walk, run and jump with WASD, or hop on the red
  scooter (E) and lean through the ring-route at speed, headlamp blazing at dusk.
- **A living day** — a full day/night cycle with a gradient sky, moving sun,
  golden hour, stars, lit windows, glowing lanterns and the lighthouse beam;
  rain showers roll in and the river "sings" by the bridge.
- **People with errands** — six named villagers wander their haunts, chat in
  dialogue boxes, and hand you a five-quest main story with markers, a quest
  tracker, XP, levels and coins scattered across the vale.
- **Maps & route** — a round minimap with a dashed golden route to your current
  objective, a compass strip, and a full labelled world map on **M**.

![Riding the bridge at dusk toward the lighthouse](screenshots/03-dusk-bridge.jpg)

## Quests

1. **A Favour for Elder Mira** — meet her by the fountain.
2. **Star-Herbs for the Soup** — gather 5 glowing herbs, marked by light-beams.
3. **Parcel for the Lighthouse** — cross the bridge west to Finn.
4. **Ride the Ring-Route** — scooter through 6 golden rings, village → windmill → moon gate road.
5. **Light the Plaza Lanterns** — dusk falls; light all four, then watch the fireworks.

![The world map, with the route to the next ring](screenshots/04-world-map.jpg)

## Controls

| Key | Action |
|---|---|
| W A S D | Move (camera-relative) / ride |
| Mouse drag + wheel | Orbit camera / zoom |
| Shift | Run |
| Space | Jump |
| E | Talk · ride / park scooter · light lantern |
| M | World map |
| P / Esc | Pause |

## Tech

True 3D with **Three.js** (vendored locally in `game/vendor/`, MIT) — the game
is a single `game/index.html` plus that library, runs fully offline from static
files with no network requests, and synthesises all sound (birdsong, chimes,
quest fanfares) with WebAudio. Terrain, houses, trees, characters and the
scooter are all procedural geometry; no external assets.

Run locally: `node serve.ts`, then open http://localhost:8080 — or serve
`game/` with any static server and open `index.html`.
Hand-in: `node main.ts` copies `game/` + `screenshots/` to `/output` and writes
the dossier via `vendor/makefun-game.ts`.

## License

MIT — see [LICENSE](LICENSE). Three.js is MIT-licensed by its authors.
