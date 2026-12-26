# SKYWARD ISLES: 288 Quests, 12 Islands, 24 Towers, 288 Wind Bridges, 6 Factions, 36 Recipes, 72 Relics, 12 Guardians

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/jhonkarl436-max/skyward-isles-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/jhonkarl436-max/skyward-isles-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/reward?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

## Overview

Soar across majestic floating archipelagoes in **SKYWARD ISLES**, an expansive open-world adventure where players light 24 towers, raise 12 islands across 288 quests in 12 chapters, and open 288 wind bridges connecting the skies. Experience the signature tower beam hook moment, dynamic horizon and terrain system, and curved readable bridges featuring active quest routes across 6 factions, 24 wind routes, 36 crafting recipes, 72 relics, and 12 guardians.

## World Features & Depth

- **12 Islands** across 6 biomes (Meadow, Ember, Frost, Dusk, Coral, Storm)
- **24 Towers** with radiant lighting beacons
- **288 Quests** structured across 12 immersive chapters
- **288 Wind Bridges** connecting the archipelago
- **6 Factions** with unique standing rewards
- **24 Wind Routes** across active weather corridors
- **36 Crafting Recipes** combining biome materials
- **72 Relics** hidden across floating cliffs
- **12 Guardians** defending domain sanctums
- **4 Vehicles** (Sky Boots, Zephyr Skiff, Aether Cruiser, Solar Galleon)

## Quest Kinds

- **Ignite:** Light beacon towers across the islands
- **Chart:** Map landmarks and explore horizons
- **Ferry:** Transport cargo between settlements
- **Gather:** Collect rare botanical and mineral resources
- **Rescue:** Save stranded skyfolk
- **Race:** Dash across high-altitude gales
- **Defend:** Guard beacons against storms
- **Escort:** Pilot airships through turbulent mists
- **Repair:** Mend damaged bridges and structures
- **Vista:** Record breathtaking panoramic views
- **Trade:** Barter with traveling merchants
- **Finale:** Master each chapter's ultimate challenge

## Core Systems & Rendering

- **Horizon & Terrain System:** Layered parallax sky and cloud ranges, dynamic dawn sun disc at 45% height, organic island rims with multi-tiered cliff geometry, tapered rocky undersides with strata and hanging crystals, and interconnected wind networks.
- **Curved Readable Bridges & Quest Route:** Smoothly rendered arching wind bridges connecting islands, dynamically annotated with active quest routing and priority-sorted labels to prevent visual overlap.
- **Tower Beam Hook Moment:** Ignition triggers sweeping vertical light beams, giant ring gates (~100px radius), and resonant soundscapes that raise sunken island tiers from the cloud sea.

## Controls

- **Movement:** WASD or Arrow Keys to navigate on foot or steer vessels
- **Ignite / Interact:** E or Space to light beacons and activate objects
- **Vehicle Mode:** 1-4 keys to switch active vehicles (Sky Boots, Zephyr Skiff, Aether Cruiser, Solar Galleon)
- **Action:** R key for special contextual actions

## Running & Building

`SKYWARD ISLES` is a static web game located under `game/`. You can open it via any local static server. 

- **Local Serve:**
  ```bash
  node serve.ts
  ```
  Then open `http://localhost:8080`.
- **Dossier Build:** `main.ts` copies `game/` and `screenshots/` to the output directory and generates `dossier.json`.
  ```bash
  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
  ```
