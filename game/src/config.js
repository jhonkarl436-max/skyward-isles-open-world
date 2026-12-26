export const TITLE = "SKYWARD ISLES: Light 24 Towers, Raise 12 Islands, 144 Quests, 288 Wind Bridges";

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

export const QUEST_TOTAL = 144;

export const QUESTS = [];
for (let i = 0; i < ISLANDS.length; i++) {
  const isl = ISLANDS[i];
  const islandTowers = TOWERS.filter(t => t.island === i);
  for (let s = 0; s < 12; s++) {
    const qIdx = i * 12 + s;
    const id = `q${qIdx + 1}`;
    const arch = ARCHETYPES[s];
    const towerObj = islandTowers[s % islandTowers.length];
    const tower = towerObj.id;
    const material = BIOME_MATERIALS[isl.biome][s];
    const reward = `${material} ${arch.rewardBase}`;
    const coins = Math.round(50 + (qIdx / 143) * 550);
    const chapter = i + 1;

    let title;
    if (i === 0 && s === 0) {
      title = 'Ignite Solace North';
    } else {
      title = `${arch.verb} ${towerObj.name} on ${isl.name}`;
    }

    const desc = `${arch.action} at ${towerObj.name} on ${isl.name}.`;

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
