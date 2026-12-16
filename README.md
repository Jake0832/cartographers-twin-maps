# The Cartographer's Twin Maps — Spot the Difference

[![competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Jake0832/cartographers-twin-maps/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Jake0832/cartographers-twin-maps/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Bounty: https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

A cartographer drew every place twice — MAP A, the original, and MAP B,
the twin. Overnight, someone quietly redrew the twin: a crescent moon grew
full, a cable car changed colour, a snowman's scarf turned purple. Find
every difference before the map-room clock runs out.

## How to play

- **Click a difference on either map.** Both maps get ringed in green with
  a check badge, particles burst, and a chime climbs in pitch as your
  combo grows.
- **Combo scoring:** consecutive finds multiply — ×2, ×3, ×4… — with score
  popups on the map. A wrong click stamps a red cross, shakes the map,
  costs 5 seconds and breaks the combo.
- **Hint (H)** pulses a gold ring around one unfound difference on both
  maps, at a cost of 8 seconds with a 12-second cooldown.
- **Lens (M)** opens a magnifying lens that zooms the same spot on both
  maps at once, so fine details can be compared side by side.
- Three twin maps of rising difficulty: **Alpine Village at Dusk**
  (8 differences), **Coral Reef Lagoon** (9) and **The Botanical
  Observatory** (10). Differences hide as missing objects, colour swaps,
  shape changes, counts that are one short and things turned around.
- The HUD always shows a giant REMAINING counter, found x of y, SCORE,
  TIME and COMBO, plus a time bar that drains from green to red. Clear a
  map for a star rating based on time, accuracy and hints used.
- Keys: **1–3** pick a map, **H** hint, **M** lens, **R** restart,
  **N** next map.

Everything is hand-drawn on canvas in code — no libraries, no network,
no image or font assets; sound is synthesized with WebAudio.

## Layout

- `game/` — the static game (`index.html` plus `src/*.js` split by job:
  levels, three scene painters, render, input, audio, draw helpers)
- `screenshots/` — four real renders, cover first
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to the
  output and writes `dossier.json` with the vendored make.fun library

MIT licensed.
