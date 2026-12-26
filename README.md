# SKYWARD ISLES: Light 24 Towers, Raise 12 Islands, 144 Quests in 12 Chapters, 288 Wind Bridges

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/jhonkarl436-max/skyward-isles-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/jhonkarl436-max/skyward-isles-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

## Overview

Soar across majestic floating archipelagoes in **SKYWARD ISLES**, an expansive open-world adventure where players light 24 towers, raise 12 islands across 144 quests in 12 chapters, and open 288 wind bridges connecting the skies. Experience the signature tower beam hook moment, dynamic horizon and terrain system, and curved readable bridges featuring active quest routes.

## World Features & Depth

- **12 Islands** across 6 biomes (Meadow, Ember, Frost, Dusk, Coral, Storm)
- **24 Towers** with radiant lighting beacons
- **144 Quests** structured across 12 immersive chapters
- **288 Wind Bridges** connecting the archipelago
- **27 Landmarks** to explore and chart
- **18 NPCs** with unique lore and dialogue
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

- **Horizon & Terrain System:** Layered parallax sky and cloud ranges, dynamic horizon sun with reflections, organic island rims with multi-tiered cliff geometry, topographic contour rings, and interconnected wind networks.
- **Curved Readable Bridges & Quest Route:** Smoothly rendered arching wind bridges connecting islands, dynamically annotated with active quest routing and priority-sorted labels to prevent visual overlap.
- **Tower Beam Hook Moment:** Ignition triggers sweeping vertical light beams and resonant soundscapes that raise sunken island tiers from the cloud sea.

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
