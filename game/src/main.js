import { createWorld, updateWorld, towersLit, currentQuest } from './world.js';
import { draw } from './render.js';
import { createInput } from './input.js';
import { setupShot } from './shots.js';
import { VEHICLES } from './config.js';

const canvas = document.getElementById('game');
if (!canvas) {
  console.error("Canvas element #game not found");
}

const ctx = canvas.getContext('2d');
const input = createInput(canvas);

const urlParams = new URLSearchParams(window.location.search);
const seed = parseInt(urlParams.get('seed')) || 1;
const shot = urlParams.get('shot');

const state = createWorld(seed);

if (shot) {
  setupShot(state, shot);
  const statusEl = document.getElementById('status');
  if (statusEl) {
    statusEl.style.display = 'none';
  }
}

let lastTime = performance.now();
let statusTimer = 0;

function loop(now) {
  requestAnimationFrame(loop);
  const rawDt = (now - lastTime) / 1000;
  const dt = Math.min(rawDt, 0.1);
  lastTime = now;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const displayW = window.innerWidth;
  const displayH = window.innerHeight;

  if (canvas.width !== Math.floor(displayW * dpr) || canvas.height !== Math.floor(displayH * dpr)) {
    canvas.width = Math.floor(displayW * dpr);
    canvas.height = Math.floor(displayH * dpr);
    canvas.style.width = displayW + 'px';
    canvas.style.height = displayH + 'px';
  }

  ctx.save();
  ctx.scale(dpr, dpr);
  const w = displayW;
  const h = displayH;

  if (!shot) {
    const axes = input.axes;
    const action = input.action;

    if (input.vehiclePressed) {
      input.consume();
      const lit = towersLit(state);
      if (state.player.mode === 'foot') {
        state.player.mode = 'vehicle';
        state.player.vehicle = Math.min(1 + Math.floor(lit / 6), 3);
        state.message = `Mounted ${VEHICLES[state.player.vehicle].name}`;
      } else {
        state.player.mode = 'foot';
        state.message = 'Dismounted to Sky Boots';
      }
      state.banner = state.message;
      state.bannerT = 3.0;
    }

    updateWorld(state, { x: axes.x, y: axes.y, action }, dt);
    if (action) input.consume();

    statusTimer += dt;
    if (statusTimer >= 1.0) {
      statusTimer = 0;
      const statusEl = document.getElementById('status');
      if (statusEl) {
        const lit = towersLit(state);
        const cq = currentQuest(state);
        statusEl.textContent = `Towers lit: ${lit}/24. Current quest: ${cq ? cq.title : 'All completed'}.`;
      }
    }
  }

  draw(ctx, state, w, h);
  ctx.restore();
}

requestAnimationFrame(loop);
