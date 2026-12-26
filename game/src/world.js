import { TITLE, WORLD, ISLANDS, TOWERS, LANDMARKS, QUESTS, VEHICLES, NPCS, BIOMES } from './config.js';
import { mulberry32 } from './random.js';

export const BRIDGE_COUNT = 288;

export function bridgesOpen(state) {
  return state.lit.size * 12;
}

export function towersLit(state) {
  return state.lit.size;
}

export function islandsRaised(state) {
  let count = 0;
  for (let i = 0; i < ISLANDS.length; i++) {
    if (state.targetLift[i] >= 1.0) count++;
  }
  return count;
}

function getTowerPos(tower) {
  const isl = ISLANDS[tower.island];
  return { x: isl.x + tower.dx, y: isl.y + tower.dy };
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const l2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
  if (l2 === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
}

export function islandAt(state, x, y) {
  for (let i = 0; i < ISLANDS.length; i++) {
    const isl = ISLANDS[i];
    const r = isl.r * (0.4 + 0.6 * (state.lift ? state.lift[i] : 1));
    if (Math.hypot(x - isl.x, y - isl.y) <= r) {
      return i;
    }
  }
  return -1;
}

export function onBridge(state, x, y) {
  if (!state.lit || state.lit.size === 0) return false;
  for (const tid of state.lit) {
    const tower = TOWERS[tid];
    if (!tower) continue;
    const tPos = getTowerPos(tower);
    for (let i = 0; i < ISLANDS.length; i++) {
      const isl = ISLANDS[i];
      if (distToSegment(x, y, tPos.x, tPos.y, isl.x, isl.y) < 46) {
        return true;
      }
    }
  }
  return false;
}

export function nearestTower(state) {
  let nearest = TOWERS[0];
  let minDist = Infinity;
  const px = state.player.x;
  const py = state.player.y;
  for (let i = 0; i < TOWERS.length; i++) {
    const t = TOWERS[i];
    const pos = getTowerPos(t);
    const d = Math.hypot(px - pos.x, py - pos.y);
    if (d < minDist) {
      minDist = d;
      nearest = t;
    }
  }
  return nearest;
}

export function currentQuest(state) {
  if (state.questIndex >= QUESTS.length) return null;
  return QUESTS[state.questIndex];
}

export function createWorld(seed) {
  const rng = mulberry32(typeof seed === 'number' ? seed : 12345);
  const clouds = [];
  for (let i = 0; i < 60; i++) {
    clouds.push({
      x: rng() * WORLD.w,
      y: rng() * WORLD.h,
      s: 40 + rng() * 80,
      v: 10 + rng() * 20
    });
  }
  const birds = [];
  for (let i = 0; i < 24; i++) {
    birds.push({
      x: rng() * WORLD.w,
      y: rng() * WORLD.h,
      vx: (rng() - 0.5) * 50,
      vy: (rng() - 0.5) * 50,
      phase: rng() * Math.PI * 2
    });
  }

  const startIsl = ISLANDS[0];
  return {
    seed,
    time: 0,
    player: {
      x: startIsl.x,
      y: startIsl.y,
      vx: 0,
      vy: 0,
      dir: 1,
      mode: 'foot',
      vehicle: 0
    },
    lit: new Set(),
    questIndex: 0,
    doneQuests: new Set(),
    coins: 0,
    feathers: 0,
    message: '',
    banner: '',
    bannerT: 0,
    particles: [],
    clouds,
    birds,
    lift: new Float32Array(ISLANDS.length),
    targetLift: new Float32Array(ISLANDS.length),
    bridgePulse: 0
  };
}

export function updateWorld(state, input, dt) {
  const p = state.player;
  const isFoot = p.mode === 'foot';
  const onIsl = islandAt(state, p.x, p.y) !== -1;
  const onBrg = onBridge(state, p.x, p.y);

  let targetSpeed = 260;
  if (!isFoot) {
    const vDef = VEHICLES[p.vehicle] || VEHICLES[0];
    targetSpeed = vDef.speed * 45;
  } else if (!onIsl && !onBrg) {
    targetSpeed = 90;
  }

  const ax = (input.x || 0) * targetSpeed;
  const ay = (input.y || 0) * targetSpeed;

  p.vx += (ax - p.vx) * Math.min(1, dt * 10);
  p.vy += (ay - p.vy) * Math.min(1, dt * 10);

  p.x += p.vx * dt;
  p.y += p.vy * dt;

  p.x = Math.max(50, Math.min(WORLD.w - 50, p.x));
  p.y = Math.max(50, Math.min(WORLD.h - 50, p.y));

  if (input.x !== 0) {
    p.dir = Math.sign(input.x);
  }

  if (input.vehicle !== undefined && input.vehicle !== p.vehicle) {
    p.vehicle = input.vehicle;
  }

  // Tower lighting
  const nearT = nearestTower(state);
  const tPos = getTowerPos(nearT);
  const distToT = Math.hypot(p.x - tPos.x, p.y - tPos.y);

  if (distToT < 90 && input.action && !state.lit.has(nearT.id)) {
    state.lit.add(nearT.id);
    state.targetLift[nearT.island] = Math.min(1, state.targetLift[nearT.island] + 0.5);
    state.bridgePulse = 1;
    state.banner = "TOWER LIT — island rising, 12 wind bridges open!";
    state.bannerT = 4.0;

    for (let i = 0; i < 80; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 50 + Math.random() * 200;
      state.particles.push({
        x: tPos.x,
        y: tPos.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0 + Math.random(),
        maxLife: 2.0,
        color: BIOMES[ISLANDS[nearT.island].biome]?.accent || '#ffb703'
      });
    }
  }

  // Quests
  const cq = currentQuest(state);
  if (cq && !state.doneQuests.has(cq.id)) {
    const towerLit = state.lit.has(cq.tower);
    const atIsland = islandAt(state, p.x, p.y) === cq.island;
    if (towerLit || atIsland) {
      state.doneQuests.add(cq.id);
      state.coins += 100;
      state.questIndex++;
      state.banner = `QUEST COMPLETE: ${cq.title}`;
      state.bannerT = 4.0;
    }
  }

  // Particles update
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.vy += 50 * dt;
    pt.life -= dt;
    if (pt.life <= 0) {
      state.particles.splice(i, 1);
    }
  }

  // Clouds update
  for (const c of state.clouds) {
    c.x += c.v * dt;
    if (c.x > WORLD.w + 200) c.x = -200;
  }

  // Birds update
  for (const b of state.birds) {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.phase += dt * 2;
    b.vy += Math.sin(b.phase) * 10 * dt;
    if (b.x < 0) b.x = WORLD.w;
    if (b.x > WORLD.w) b.x = 0;
    if (b.y < 0) b.y = WORLD.h;
    if (b.y > WORLD.h) b.y = 0;
  }

  // Lift easing
  for (let i = 0; i < ISLANDS.length; i++) {
    state.lift[i] += (state.targetLift[i] - state.lift[i]) * Math.min(1, dt * 2);
  }

  state.bridgePulse = Math.max(0, state.bridgePulse - dt * 2);
  state.bannerT = Math.max(0, state.bannerT - dt);
  state.time += dt;
}
