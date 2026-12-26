export const TITLE = "SKYWARD ISLES: 288 Quests, 12 Islands, 24 Towers, 288 Wind Bridges, 6 Factions, 36 Recipes, 72 Relics";

export const WORLD = {
  w: 5200,
  h: 3800
};

export const BIOMES = [
  { name: 'Meadow', top: '#8fd14f', cliff: '#5c8a32', accent: '#ffe156', decor: '#365c19' },
  { name: 'Ember', top: '#e0533c', cliff: '#933322', accent: '#ffb703', decor: '#521910' },
  { name: 'Frost', top: '#a8dadc', cliff: '#457b9d', accent: '#f1faee', decor: '#1d3557' },
  { name: 'Dusk', top: '#9b5de5', cliff: '#5f2a84', accent: '#fee440', decor: '#351253' },
  { name: 'Coral', top: '#ff6b6b', cliff: '#c93b3b', accent: '#4ecdc4', decor: '#7a1f1f' },
  { name: 'Storm', top: '#4a5568', cliff: '#2d3748', accent: '#cbd5e0', decor: '#1a202c' }
];

export const ISLANDS = [
  { id: 'solace', name: 'Isle of Solace', x: 900, y: 1000, r: 380, biome: 0, tagline: 'Verdant winds whisper ancient songs.' },
  { id: 'emberpeak', name: 'Emberpeak Crag', x: 2600, y: 800, r: 420, biome: 1, tagline: 'Volcanic fires forge the upper skies.' },
  { id: 'frostveil', name: 'Frostveil Plateau', x: 4200, y: 1000, r: 350, biome: 2, tagline: 'Crystal glaciers mirror eternal starlight.' },
  { id: 'zephyr', name: 'Zephyr Reach', x: 1400, y: 2200, r: 400, biome: 3, tagline: 'Twilight mists shroud floating monoliths.' },
  { id: 'coralreef', name: 'Coral Atoll', x: 3200, y: 2000, r: 360, biome: 4, tagline: 'Luminescent reefs drift among cloud seas.' },
  { id: 'stormhold', name: 'Stormhold Bastion', x: 4300, y: 2800, r: 450, biome: 5, tagline: 'Thunderheads crown the high fortress.' },
  { id: 'verdant', name: 'Verdant Hollow', x: 600, y: 3000, r: 340, biome: 0, tagline: 'Lush canopies hide forgotten shrines.' },
  { id: 'obsidian', name: 'Obsidian Spire', x: 2000, y: 3200, r: 390, biome: 1, tagline: 'Molten rivers carve basalt pillars.' },
  { id: 'aurora', name: 'Aurora Chasm', x: 3800, y: 3400, r: 320, biome: 2, tagline: 'Boreal lights dance across frozen cliffs.' },
  { id: 'aether', name: 'Aetheria Prime', x: 2600, y: 1400, r: 460, biome: 3, tagline: 'The celestial core of the sky archipelago.' },
  { id: 'sunken', name: 'Sunken Cloud', x: 1000, y: 500, r: 300, biome: 4, tagline: 'Sub-atmospheric banks of glowing foam.' },
  { id: 'cyclone', name: 'Cyclone Eye', x: 4600, y: 500, r: 310, biome: 5, tagline: 'The swirling vortex of permanent gales.' }
];

export const TOWERS = [
  { id: 0, island: 0, dx: -120, dy: -80, name: 'Solace North Beacon' },
  { id: 1, island: 0, dx: 140, dy: 100, name: 'Solace South Beacon' },
  { id: 2, island: 1, dx: -150, dy: -100, name: 'Ember Hearth Tower' },
  { id: 3, island: 1, dx: 160, dy: 120, name: 'Magma Spire' },
  { id: 4, island: 2, dx: -130, dy: -90, name: 'Glacial Needle' },
  { id: 5, island: 2, dx: 110, dy: 130, name: 'Frostbite Pillar' },
  { id: 6, island: 3, dx: -140, dy: -110, name: 'Dusk Spire' },
  { id: 7, island: 3, dx: 120, dy: 140, name: 'Twilight Beacon' },
  { id: 8, island: 4, dx: -120, dy: -120, name: 'Coral Lighthouse' },
  { id: 9, island: 4, dx: 130, dy: 110, name: 'Abyssal Flare' },
  { id: 10, island: 5, dx: -160, dy: -130, name: 'Thunder Spire' },
  { id: 11, island: 5, dx: 150, dy: 140, name: 'Lightning Bastion' },
  { id: 12, island: 6, dx: -110, dy: -100, name: 'Fern Beacon' },
  { id: 13, island: 6, dx: 120, dy: 110, name: 'Moss Tower' },
  { id: 14, island: 7, dx: -130, dy: -120, name: 'Basalt Needle' },
  { id: 15, island: 7, dx: 140, dy: 130, name: 'Cinder Tower' },
  { id: 16, island: 8, dx: -120, dy: -110, name: 'Boreal Beacon' },
  { id: 17, island: 8, dx: 110, dy: 120, name: 'Prism Spire' },
  { id: 18, island: 9, dx: -180, dy: -140, name: 'Zenith Pillar' },
  { id: 19, island: 9, dx: 170, dy: 150, name: 'Aether Spire' },
  { id: 20, island: 10, dx: -100, dy: -90, name: 'Cloud Light' },
  { id: 21, island: 10, dx: 110, dy: 100, name: 'Mist Beacon' },
  { id: 22, island: 11, dx: -110, dy: -110, name: 'Gale Tower' },
  { id: 23, island: 11, dx: 120, dy: 120, name: 'Storm Eye Beacon' }
];

export const LANDMARKS = [
  { name: 'Whispering Shrine', island: 0, dx: 50, dy: -150, icon: '⚡', kind: 'shrine' },
  { name: 'Windmill Ruins', island: 0, dx: -180, dy: 80, icon: '⚙', kind: 'ruin' },
  { name: 'Magma Forge', island: 1, dx: 100, dy: 50, icon: '⚒', kind: 'forge' },
  { name: 'Caldera Edge', island: 1, dx: -120, dy: -160, icon: '♨', kind: 'hazard' },
  { name: 'Dragon Nest', island: 1, dx: 0, dy: -200, icon: '🐉', kind: 'nest' },
  { name: 'Ice Crystal Cave', island: 2, dx: -100, dy: 100, icon: '❄', kind: 'cave' },
  { name: 'Frozen Monolith', island: 2, dx: 120, dy: -80, icon: '🧊', kind: 'monolith' },
  { name: 'Twilight Archive', island: 3, dx: 80, dy: 120, icon: '📜', kind: 'archive' },
  { name: 'Starlit Gazebo', island: 3, dx: -90, dy: -100, icon: '✨', kind: 'gazebo' },
  { name: 'Pearl Grotto', island: 4, dx: -140, dy: 60, icon: '🐚', kind: 'grotto' },
  { name: 'Tidal Basin', island: 4, dx: 100, dy: -120, icon: '🌊', kind: 'basin' },
  { name: 'Storm Citadel Gate', island: 5, dx: 0, dy: 150, icon: '🏰', kind: 'gate' },
  { name: 'Lightning Rod Array', island: 5, dx: -130, dy: -100, icon: '⚡', kind: 'array' },
  { name: 'Thunder Arena', island: 5, dx: 150, dy: -50, icon: '⚔', kind: 'arena' },
  { name: 'Ancient Grove', island: 6, dx: -100, dy: -100, icon: '🌲', kind: 'grove' },
  { name: 'Druid Stone', island: 6, dx: 120, dy: 90, icon: '🗿', kind: 'stone' },
  { name: 'Obsidian Throne', island: 7, dx: 0, dy: 0, icon: '🪑', kind: 'throne' },
  { name: 'Sulphur Spring', island: 7, dx: -140, dy: 120, icon: '♨', kind: 'spring' },
  { name: 'Aurora Observatory', island: 8, dx: 90, dy: 90, icon: '🔭', kind: 'observatory' },
  { name: 'Glacial Vault', island: 8, dx: -100, dy: -110, icon: '🗝', kind: 'vault' },
  { name: 'Aether Core Sanctum', island: 9, dx: 0, dy: 0, icon: '💎', kind: 'sanctum' },
  { name: 'Sky Harbor', island: 9, dx: -200, dy: 150, icon: '⚓', kind: 'harbor' },
  { name: 'Celestial Arch', island: 9, dx: 180, dy: -160, icon: '🌈', kind: 'arch' },
  { name: 'Fog Weaver Workshop', island: 10, dx: 80, dy: 80, icon: '🧶', kind: 'workshop' },
  { name: 'Vortex Core', island: 11, dx: 0, dy: 0, icon: '🌀', kind: 'core' },
  { name: 'Gale Shrine', island: 11, dx: -120, dy: -100, icon: '🌪', kind: 'shrine' },
  { name: 'Windrider Roost', island: 11, dx: 130, dy: 110, icon: '🦅', kind: 'roost' }
];

const ARCHETYPES = [
  { key: 'ignite', verb: 'Ignite', action: 'Light the beacon', rewardBase: 'Compass' },
  { key: 'chart', verb: 'Chart', action: 'Map the surroundings', rewardBase: 'Scroll' },
  { key: 'ferry', verb: 'Ferry', action: 'Transport supplies', rewardBase: 'Pouch' },
  { key: 'gather', verb: 'Gather', action: 'Collect rare materials', rewardBase: 'Shard' },
  { key: 'rescue', verb: 'Rescue', action: 'Save stranded travelers', rewardBase: 'Amulet' },
  { key: 'race', verb: 'Race', action: 'Dash across the gales', rewardBase: 'Wings' },
  { key: 'defend', verb: 'Defend', action: 'Guard the outpost', rewardBase: 'Shield' },
  { key: 'escort', verb: 'Escort', action: 'Pilot the airship', rewardBase: 'Helm' },
  { key: 'repair', verb: 'Repair', action: 'Mend the structures', rewardBase: 'Hammer' },
  { key: 'photograph', verb: 'Record', action: 'Capture the vista', rewardBase: 'Lens' },
  { key: 'trade', verb: 'Trade', action: 'Barter with merchants', rewardBase: 'Token' },
  { key: 'finale', verb: 'Conquer', action: 'Master the domain', rewardBase: 'Crown' }
];

const BIOME_MATERIALS = [
  ['Leaf', 'Moss', 'Fern', 'Spore', 'Amber', 'Dew', 'Grove', 'Vine', 'Root', 'Blossom', 'Sylvan', 'Verdant'],
  ['Magma', 'Cinder', 'Basalt', 'Ash', 'Flame', 'Obsidian', 'Forge', 'Sulphur', 'Pyre', 'Ember', 'Scorched', 'Caldera'],
  ['Ice', 'Frost', 'Glacial', 'Crystal', 'Boreal', 'Snow', 'Prism', 'Aurora', 'Borealis', 'Hail', 'Polar', 'Chime'],
  ['Dusk', 'Twilight', 'Astral', 'Starlight', 'Ether', 'Nebula', 'Zenith', 'Aether', 'Sky', 'Void', 'Glow', 'Eclipse'],
  ['Coral', 'Pearl', 'Tidal', 'Abyssal', 'Shell', 'Glow', 'Sunken', 'Wave', 'Deep', 'Lagoon', 'Current', 'Reef'],
  ['Thunder', 'Bolt', 'Gale', 'Storm', 'Volt', 'Tempest', 'Bastion', 'Lightning', 'Cyclone', 'Gale', 'Static', 'Apex']
];

export const QUEST_KINDS = [
  { key: 'ignite', label: 'Ignite Tower', icon: '🗼' },
  { key: 'chart', label: 'Chart Landmark', icon: '🗺️' },
  { key: 'ferry', label: 'Ferry Cargo', icon: '📦' },
  { key: 'gather', label: 'Gather Resource', icon: '🌿' },
  { key: 'rescue', label: 'Rescue Skyfolk', icon: '🤝' },
  { key: 'race', label: 'Race the Wind', icon: '💨' },
  { key: 'defend', label: 'Defend Beacon', icon: '🛡️' },
  { key: 'escort', label: 'Escort Skiff', icon: '⛵' },
  { key: 'repair', label: 'Repair Bridge', icon: '🌉' },
  { key: 'photograph', label: 'Record Vista', icon: '📸' },
  { key: 'trade', label: 'Trade Merchant', icon: '🪙' },
  { key: 'finale', label: 'Chapter Finale', icon: '👑' }
];

export const QUEST_TOTAL = 288;

export const QUESTS = [];
for (let i = 0; i < ISLANDS.length; i++) {
  const isl = ISLANDS[i];
  const islandTowers = TOWERS.filter(t => t.island === i);
  for (let s = 0; s < ARCHETYPES.length; s++) {
    const arch = ARCHETYPES[s];
    for (let v = 0; v < 2; v++) {
      const qIdx = i * 24 + s * 2 + v;
      const id = `q${qIdx + 1}`;
      const towerObj = islandTowers[(s + v) % islandTowers.length];
      const tower = towerObj.id;
      const material = BIOME_MATERIALS[isl.biome][(s + v) % BIOME_MATERIALS[isl.biome].length];
      const rewardBase = arch.rewardBase;
      const reward = v === 0 ? `${material} ${rewardBase}` : `${material} Greater ${rewardBase}`;
      const coins = Math.round(50 + (qIdx / 287) * 950);
      const chapter = i + 1;

      let title;
      if (i === 0 && s === 0 && v === 0) {
        title = 'Ignite Solace North';
      } else if (v === 0) {
        title = `${arch.verb} ${towerObj.name} on ${isl.name}`;
      } else {
        title = `${arch.verb} Deep ${towerObj.name} (${arch.rewardBase} II) on ${isl.name}`;
      }

      const desc = `${arch.action} at ${towerObj.name} on ${isl.name} (Variant ${v + 1}).`;

      QUESTS.push({
        id,
        title,
        island: i,
        tower,
        reward,
        desc,
        chapter,
        kind: arch.key,
        coins
      });
    }
  }
}

export const VEHICLES = [
  { name: 'Sky Boots', speed: 4, icon: '👢', desc: 'Standard footwear for walking across island turf.' },
  { name: 'Zephyr Skiff', speed: 7, icon: '⛵', desc: 'A light wooden skiff unlocked by lighting 4 towers.' },
  { name: 'Aether Cruiser', speed: 10, icon: '🛸', desc: 'A swift vessel of ancient tech unlocked by 12 towers.' },
  { name: 'Solar Galleon', speed: 14, icon: '🚢', desc: 'The ultimate sky dreadnought unlocked by all 24 towers.' }
];

export const NPCS = [
  { name: 'Elder Bram', island: 0, role: 'Keeper', line: 'The winds carry whispers of awakening towers.' },
  { name: 'Fynn', island: 0, role: 'Scout', line: 'Watch your step near the cliff edges!' },
  { name: 'Ignis', island: 1, role: 'Blacksmith', line: 'The heat here tempers more than just steel.' },
  { name: 'Cinder', island: 1, role: 'Miner', line: 'Watch out for spurting magma vents.' },
  { name: 'Boreas', island: 2, role: 'Sage', line: 'Ice preserves both memory and bone.' },
  { name: 'Yvaine', island: 2, role: 'Explorer', line: 'The glaciers hide paths to the upper sky.' },
  { name: 'Vesper', island: 3, role: 'Librarian', line: 'Every star holds a story written in light.' },
  { name: 'Coralia', island: 4, role: 'Divers Guide', line: 'The clouds below glow like a sunken sea.' },
  { name: 'Nautical', island: 4, role: 'Sailor', line: 'Fair winds when the beacons burn bright.' },
  { name: 'Thorvald', island: 5, role: 'Commander', line: 'Hold the line against the eternal gale!' },
  { name: 'Volt', island: 5, role: 'Guard', line: 'Lightning strikes twice if you are careless.' },
  { name: 'Fern', island: 6, role: 'Druid', line: 'The roots run deep into the floating stone.' },
  { name: 'Basalt', island: 7, role: 'Warder', line: 'Only the strong endure the obsidian trials.' },
  { name: 'Aurelia', island: 8, role: 'Astronomer', line: 'Look to the northern lights for guidance.' },
  { name: 'Aetherius', island: 9, role: 'Archmage', line: 'We stand at the beating heart of the archipelago.' },
  { name: 'Zephyra', island: 9, role: 'Pilot', line: 'The sky bridges are our only salvation.' },
  { name: 'Misty', island: 10, role: 'Weaver', line: 'We spin fog into gossamer wings.' },
  { name: 'Gale', island: 11, role: 'Storm Master', line: 'Welcome to the eye of the eternal storm.' }
];

export const FACTIONS = [
  { name: 'Order of the Zephyr', color: '#38bdf8', homeIsland: 'Isle of Solace', standingReward: 'Zephyr Crest' },
  { name: 'Ashen Syndicate', color: '#e0533c', homeIsland: 'Emberpeak Crag', standingReward: 'Magma Core' },
  { name: 'Frostguard Vanguard', color: '#a8dadc', homeIsland: 'Frostveil Plateau', standingReward: 'Glacial Prism' },
  { name: 'Duskveil Brotherhood', color: '#9b5de5', homeIsland: 'Zephyr Reach', standingReward: 'Astral Latch' },
  { name: 'Coral Tide Coalition', color: '#ff6b6b', homeIsland: 'Coral Atoll', standingReward: 'Abyssal Pearl' },
  { name: 'Stormhold Sovereignty', color: '#4a5568', homeIsland: 'Stormhold Bastion', standingReward: 'Tempest Bolt' }
];

export const WEATHER_ROUTES = [
  { name: 'Solace-Ember Windway', from: 'solace', to: 'emberpeak', weather: 'Thermal updraft', bonus: '+20% Speed' },
  { name: 'Ember-Frost Gale', from: 'emberpeak', to: 'frostveil', weather: 'Frost squall', bonus: '+15% Fuel' },
  { name: 'Frost-Zephyr Drift', from: 'frostveil', to: 'zephyr', weather: 'Boreal breeze', bonus: '+25% Lift' },
  { name: 'Zephyr-Coral Stream', from: 'zephyr', to: 'coralreef', weather: 'Tidal current', bonus: '+20% Coins' },
  { name: 'Coral-Storm Jet', from: 'coralreef', to: 'stormhold', weather: 'Electric shear', bonus: '+30% Speed' },
  { name: 'Storm-Verdant Current', from: 'stormhold', to: 'verdant', weather: 'Sylvan gust', bonus: '+15% Repair' },
  { name: 'Verdant-Obsidian Draft', from: 'verdant', to: 'obsidian', weather: 'Thermal surge', bonus: '+20% Speed' },
  { name: 'Obsidian-Aurora Beam', from: 'obsidian', to: 'aurora', weather: 'Aurora shimmer', bonus: '+25% XP' },
  { name: 'Aurora-Aether Pipeline', from: 'aurora', to: 'aether', weather: 'Celestial hum', bonus: '+35% Power' },
  { name: 'Aether-Sunken Wave', from: 'aether', to: 'sunken', weather: 'Mist shroud', bonus: '+20% Stealth' },
  { name: 'Sunken-Cyclone Eye', from: 'sunken', to: 'cyclone', weather: 'Vortex spin', bonus: '+40% Speed' },
  { name: 'Cyclone-Solace Circuit', from: 'cyclone', to: 'solace', weather: 'Gale highway', bonus: '+30% Lift' },
  { name: 'Solace-Zephyr Link', from: 'solace', to: 'zephyr', weather: 'Gentle draft', bonus: '+10% Coins' },
  { name: 'Ember-Coral Arc', from: 'emberpeak', to: 'coralreef', weather: 'Magma haze', bonus: '+15% Power' },
  { name: 'Frost-Storm Path', from: 'frostveil', to: 'stormhold', weather: 'Blizzard front', bonus: '+25% Shield' },
  { name: 'Zephyr-Verdant Way', from: 'zephyr', to: 'verdant', weather: 'Canopy breeze', bonus: '+15% Speed' },
  { name: 'Coral-Obsidian Run', from: 'coralreef', to: 'obsidian', weather: 'Tidal thermal', bonus: '+20% Coins' },
  { name: 'Storm-Aurora Channel', from: 'stormhold', to: 'aurora', weather: 'Lightning pulse', bonus: '+30% Power' },
  { name: 'Verdant-Aether Route', from: 'verdant', to: 'aether', weather: 'High sky stream', bonus: '+35% Lift' },
  { name: 'Obsidian-Sunken Passage', from: 'obsidian', to: 'sunken', weather: 'Basalt fog', bonus: '+15% Stealth' },
  { name: 'Aurora-Cyclone Axis', from: 'aurora', to: 'cyclone', weather: 'Vortex beam', bonus: '+40% Power' },
  { name: 'Aether-Solace Highway', from: 'aether', to: 'solace', weather: 'Zenith current', bonus: '+25% Speed' },
  { name: 'Sunken-Ember Fluvial', from: 'sunken', to: 'emberpeak', weather: 'Warm mist', bonus: '+20% Repair' },
  { name: 'Cyclone-Frost Current', from: 'cyclone', to: 'frostveil', weather: 'Ice vortex', bonus: '+30% Shield' }
];

export const CRAFTING = [];
for (let i = 0; i < 36; i++) {
  const mat1 = BIOME_MATERIALS[i % BIOME_MATERIALS.length][i % 12];
  const mat2 = BIOME_MATERIALS[(i + 1) % BIOME_MATERIALS.length][(i + 3) % 12];
  const arch = ARCHETYPES[i % ARCHETYPES.length];
  CRAFTING.push({
    name: `${mat1} ${arch.rewardBase} Mk${(i % 3) + 1}`,
    materials: [mat1, mat2],
    result: `${mat1}-${mat2} Composite ${arch.rewardBase}`
  });
}

export const COLLECTIBLES = [];
const RARITIES = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'];
for (let i = 0; i < ISLANDS.length; i++) {
  const isl = ISLANDS[i];
  for (let r = 0; r < 6; r++) {
    const mat = BIOME_MATERIALS[isl.biome][(r * 2) % BIOME_MATERIALS[isl.biome].length];
    const relicNum = i * 6 + r + 1;
    COLLECTIBLES.push({
      name: `${mat} Relic #${relicNum}`,
      island: isl.name,
      rarity: RARITIES[r]
    });
  }
}

export const BOSSES = [
  { name: 'Solace Guardian Zephyros', island: 'Isle of Solace', mechanic: 'Wind Gust Barrier' },
  { name: 'Ember Titan Ignis', island: 'Emberpeak Crag', mechanic: 'Magma Eruption Waves' },
  { name: 'Frost Colossus Borealis', island: 'Frostveil Plateau', mechanic: 'Blizzard Freeze Aura' },
  { name: 'Dusk Phantom Vespera', island: 'Zephyr Reach', mechanic: 'Shadow Mirror Clones' },
  { name: 'Coral Leviathan Abysso', island: 'Coral Atoll', mechanic: 'Tidal Wave Crush' },
  { name: 'Storm Overlord Fulgur', island: 'Stormhold Bastion', mechanic: 'Chain Lightning Strikes' },
  { name: 'Sylvan Dryad Verdis', island: 'Verdant Hollow', mechanic: 'Root Entanglement' },
  { name: 'Obsidian Monarch Basalt', island: 'Obsidian Spire', mechanic: 'Basalt Pillar Slam' },
  { name: 'Aurora Spirit Borealis', island: 'Aurora Chasm', mechanic: 'Prism Laser Beams' },
  { name: 'Aether Overlord Zenith', island: 'Aetheria Prime', mechanic: 'Gravity Well Pulses' },
  { name: 'Sunken Siren Nebula', island: 'Sunken Cloud', mechanic: 'Fog Blindness Veil' },
  { name: 'Cyclone Vortex Apex', island: 'Cyclone Eye', mechanic: 'Hurricane Singularity' }
];
