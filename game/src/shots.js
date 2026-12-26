import { ISLANDS, TOWERS, WORLD, TITLE } from './config.js';

export function setupShot(state, mode) {
  state.lit.clear();
  state.targetLift.fill(0);
  state.lift.fill(0);
  state.particles = [];
  state.bridgePulse = 1.0;

  if (mode === 'start') {
    state.lit.add(0);
    state.lit.add(1);
    state.targetLift[0] = 1.0;
    state.lift[0] = 1.0;
    const isl0 = ISLANDS[0];
    state.player.x = isl0.x - 30;
    state.player.y = isl0.y + 10;
    state.player.mode = 'vehicle';
    state.player.vehicle = 1;
    state.player.dir = 1;
    state.questIndex = 0; // Quest 1 of 288
    state.coins = 250;
    state.banner = TITLE;
    state.bannerT = 6.0;
  } else if (mode === 'play') {
    [0, 1, 2, 4, 6, 8].forEach(t => state.lit.add(t));
    [0, 1, 2, 3, 4].forEach(isl => {
      state.targetLift[isl] = 1.0;
      state.lift[isl] = 1.0;
    });
    const i2 = ISLANDS[2];
    const i3 = ISLANDS[3];
    state.player.x = (i2.x + i3.x) / 2;
    state.player.y = (i2.y + i3.y) / 2;
    state.player.mode = 'vehicle';
    state.player.vehicle = 2;
    state.questIndex = 72; // Quest 73 of 288
    state.coins = 3600;
    state.banner = "CHAPTER 4: ZEPHYR REACH — 144 WIND BRIDGES OPEN";
    state.bannerT = 4.0;
  } else if (mode === 'end') {
    for (let i = 0; i < TOWERS.length; i++) {
      state.lit.add(i);
    }
    state.targetLift.fill(1.0);
    state.lift.fill(1.0);
    state.player.x = WORLD.w / 2;
    state.player.y = WORLD.h / 2;
    state.player.mode = 'vehicle';
    state.player.vehicle = 3;
    state.questIndex = 288; // 288 of 288
    state.coins = 8800;
    state.banner = "12 ISLANDS RAISED — 24 TOWERS LIT — 288 QUESTS COMPLETED";
    state.bannerT = 5.0;
  }
}
