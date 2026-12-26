import { TITLE, WORLD, ISLANDS, TOWERS, LANDMARKS, QUESTS, VEHICLES, NPCS, BIOMES, QUEST_KINDS } from './config.js';
import { bridgesOpen, towersLit, islandsRaised, currentQuest } from './world.js';

function hash(n) {
  let x = Math.sin(n * 999.123) * 43758.5453123;
  return x - Math.floor(x);
}

function getTowerPos(tower) {
  const isl = ISLANDS[tower.island];
  return { x: isl.x + tower.dx, y: isl.y + tower.dy };
}

function processAndDrawLabels(ctx, labelRequests, camX, camY, scale, W, H) {
  if (!labelRequests || labelRequests.length === 0) return;

  // Sort by priority (1: quest, 2: island, 3: landmark, 4: npc)
  labelRequests.sort((a, b) => a.priority - b.priority);

  const placedBoxes = [];
  const placedLabels = [];

  const margin = 15;
  const topHUDHeight = 85;
  const qRect = { x: 20, y: H - 190, w: 360, h: 160 };
  const mRect = { x: W - 300, y: H - 220, w: 280, h: 200 };

  function boxRectIntersect(b1, b2) {
    return !(b1.x + b1.w <= b2.x || b1.x >= b2.x + b2.w || b1.y + b1.h <= b2.y || b1.y >= b2.y + b2.h);
  }

  function isBoxBlocked(box) {
    if (box.x < margin || box.x + box.w > W - margin || box.y < margin || box.y + box.h > H - margin) return true;
    if (box.y < topHUDHeight) return true;
    if (boxRectIntersect(box, qRect)) return true;
    if (boxRectIntersect(box, mRect)) return true;
    for (const pb of placedBoxes) {
      if (boxRectIntersect(box, pb)) return true;
    }
    return false;
  }

  function getOverlapScore(box) {
    let score = 0;
    if (box.x < margin) score += (margin - box.x);
    if (box.x + box.w > W - margin) score += (box.x + box.w - (W - margin));
    if (box.y < margin) score += (margin - box.y);
    if (box.y + box.h > H - margin) score += (box.y + box.h - (H - margin));
    if (box.y < topHUDHeight) score += (topHUDHeight - box.y);
    if (boxRectIntersect(box, qRect)) score += 1000;
    if (boxRectIntersect(box, mRect)) score += 1000;
    for (const pb of placedBoxes) {
      if (boxRectIntersect(box, pb)) {
        score += 500;
      }
    }
    return score;
  }

  for (const req of labelRequests) {
    const anchorX = (req.worldX - camX) * scale + W / 2;
    const anchorY = (req.worldY - camY) * scale + H / 2;

    ctx.save();
    ctx.font = (req.type === 'quest' || req.style === 'pill' ? 'bold ' : '') + `${req.fontSize}px sans-serif`;
    const tw = ctx.measureText(req.text).width;
    const paddingX = req.style === 'pill' ? 12 : 4;
    const paddingY = req.style === 'pill' ? 6 : 2;
    const w = tw + paddingX * 2;
    const h = req.fontSize + paddingY * 2;
    ctx.restore();

    const candidates = [
      { x: anchorX - w / 2, y: anchorY - h / 2 },
      { x: anchorX - w / 2, y: anchorY - h - 14 },
      { x: anchorX - w / 2, y: anchorY + 14 },
      { x: anchorX - w - 14, y: anchorY - h / 2 },
      { x: anchorX + 14, y: anchorY - h / 2 },
      { x: anchorX - w / 2, y: anchorY - h * 2 - 20 },
      { x: anchorX - w / 2, y: anchorY + h * 2 + 20 }
    ];

    let chosenBox = null;
    let bestScore = Infinity;

    for (const cand of candidates) {
      const box = { x: cand.x, y: cand.y, w, h };
      if (!isBoxBlocked(box)) {
        chosenBox = box;
        bestScore = 0;
        break;
      } else {
        const score = getOverlapScore(box);
        if (score < bestScore) {
          bestScore = score;
          chosenBox = box;
        }
      }
    }

    if (bestScore > 0 && (req.type === 'landmark' || req.type === 'npc')) {
      continue;
    }

    if (chosenBox) {
      placedBoxes.push(chosenBox);
      const boxCenterX = chosenBox.x + chosenBox.w / 2;
      const boxCenterY = chosenBox.y + chosenBox.h / 2;
      const shiftDist = Math.hypot(boxCenterX - anchorX, boxCenterY - anchorY);
      
      placedLabels.push({
        req,
        box: chosenBox,
        anchorX,
        anchorY,
        shiftDist
      });
    }
  }

  for (const item of placedLabels) {
    const { req, box, anchorX, anchorY, shiftDist } = item;

    if (shiftDist > 24) {
      const edgeX = Math.max(box.x, Math.min(anchorX, box.x + box.w));
      const edgeY = Math.max(box.y, Math.min(anchorY, box.y + box.h));
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(edgeX, edgeY);
      ctx.lineTo(anchorX, anchorY);
      ctx.stroke();
      ctx.restore();
    }

    if (req.style === 'pill') {
      ctx.save();
      ctx.font = `bold ${req.fontSize}px sans-serif`;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = req.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(box.x, box.y, box.w, box.h, box.h / 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(req.text, box.x + box.w / 2, box.y + box.h / 2);
      ctx.restore();
    } else {
      ctx.save();
      ctx.font = (req.type === 'quest' ? 'bold ' : '') + `${req.fontSize}px sans-serif`;
      ctx.fillStyle = req.accent;
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.8)';
      ctx.lineWidth = 3;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const cx = box.x + box.w / 2;
      const cy = box.y + box.h / 2;
      ctx.strokeText(req.text, cx, cy);
      ctx.fillText(req.text, cx, cy);
      ctx.restore();
    }
  }
}

// Precompute nearest neighbor island pairs for bridge capping
const ISLAND_NEIGHBORS = ISLANDS.map((isl, i) => {
  const sorted = ISLANDS.map((other, j) => ({
    j,
    d: i === j ? Infinity : Math.hypot(isl.x - other.x, isl.y - other.y)
  })).sort((a, b) => a.d - b.d);
  return [sorted[0].j, sorted[1].j];
});

export function draw(ctx, state, W, H) {
  const labelRequests = [];

  // 1. BRIGHTER DAWN SKY GRADIENT & DETERMINISTIC STARS
  const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
  skyGrad.addColorStop(0, '#0a0d2e');     // Deep indigo top
  skyGrad.addColorStop(0.3, '#10647c');   // Teal mid
  skyGrad.addColorStop(0.55, '#3b254a');  // Dusk transition
  skyGrad.addColorStop(0.62, '#e07a36');  // Warm amber band around 62 percent height
  skyGrad.addColorStop(1, '#9a450b');     // Horizon warm
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, H);

  // Deterministic stars in upper sky (y < H * 0.4)
  for (let s = 0; s < 60; s++) {
    const sx = (hash(s * 13.1) * W);
    const sy = (hash(s * 17.3) * (H * 0.4));
    const starAlpha = Math.max(0, 1 - (sy / (H * 0.4))) * (0.3 + 0.7 * hash(s * 23.5));
    const twinkle = 0.5 + 0.5 * Math.sin(state.time * 2 + s * 5);
    ctx.fillStyle = `rgba(255, 255, 255, ${starAlpha * twinkle})`;
    const sSize = hash(s * 31.7) > 0.75 ? 2 : 1;
    ctx.fillRect(sx, sy, sSize, sSize);
  }

  // Large low sun disc with glow at horizon right of center
  const sunX = W * 0.72;
  const sunY = H * 0.60;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 320);
  sunGlow.addColorStop(0, 'rgba(255, 245, 180, 0.95)');
  sunGlow.addColorStop(0.3, 'rgba(245, 158, 11, 0.5)');
  sunGlow.addColorStop(1, 'rgba(217, 119, 6, 0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 320, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fffdf0';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 45, 0, Math.PI * 2);
  ctx.fill();

  const camX = state.player.x;

  // Helper for drawing seamless parallax floating-island silhouette ranges
  function drawFloatingIslandSilhouetteRange(ctx, camX, factor, baselineY, scaleH, colorTop, colorBase, seedOffset) {
    ctx.fillStyle = colorTop;
    ctx.beginPath();
    const wrapWidth = W + 200;
    const shift = (camX * factor) % wrapWidth;

    for (let wrap = -1; wrap <= 1; wrap++) {
      const offsetX = wrap * wrapWidth - shift;
      for (let x = 0; x <= wrapWidth; x += 30) {
        const wx = x + camX * factor + seedOffset;
        const topH = Math.sin(wx * 0.003) * 22 + Math.cos(wx * 0.007) * 14;
        const py = baselineY - topH;
        if (x === 0 && wrap === -1) ctx.moveTo(offsetX + x, py);
        else ctx.lineTo(offsetX + x, py);
      }
      for (let x = wrapWidth; x >= 0; x -= 30) {
        const wx = x + camX * factor + seedOffset;
        const bottomH = baselineY + scaleH + Math.sin(wx * 0.004) * 15;
        ctx.lineTo(offsetX + x, bottomH);
      }
    }
    ctx.closePath();
    ctx.fill();
  }

  // Three parallax silhouette ranges of floating-island shapes with tiny lit tower windows
  drawFloatingIslandSilhouetteRange(ctx, camX, 0.04, H * 0.44, 50, 'rgba(55, 71, 98, 0.75)', 'rgba(30, 41, 59, 0.75)', 100);
  drawFloatingIslandSilhouetteRange(ctx, camX, 0.10, H * 0.51, 60, 'rgba(30, 41, 59, 0.9)', 'rgba(15, 23, 42, 0.9)', 500);

  // Tiny lit tower windows on mid range
  for (let x = -100; x <= W + 100; x += 90) {
    const shift2 = (camX * 0.10) % (W + 200);
    const renderX = x - (shift2 % 90);
    if (renderX >= -50 && renderX <= W + 50) {
      const wx = renderX + camX * 0.10 + 500;
      const topH = Math.sin(wx * 0.003) * 22 + Math.cos(wx * 0.007) * 14;
      const baseY = H * 0.51 - topH;
      if (Math.sin(wx * 0.015) > 0.2) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(renderX - 5, baseY - 24, 10, 24);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(renderX - 2, baseY - 16, 4, 6);
      }
    }
  }

  drawFloatingIslandSilhouetteRange(ctx, camX, 0.18, H * 0.57, 70, 'rgba(15, 23, 42, 0.98)', 'rgba(10, 14, 25, 0.98)', 900);

  // 2. CLOUD SEA FILLING LOWER FRAME
  const cloudSeaGrad = ctx.createLinearGradient(0, H * 0.54, 0, H);
  cloudSeaGrad.addColorStop(0, 'rgba(40, 55, 80, 0.95)');
  cloudSeaGrad.addColorStop(0.25, 'rgba(25, 35, 55, 0.98)');
  cloudSeaGrad.addColorStop(0.7, 'rgba(15, 22, 38, 1.0)');
  cloudSeaGrad.addColorStop(1, 'rgba(8, 12, 22, 1.0)');
  ctx.fillStyle = cloudSeaGrad;
  ctx.fillRect(0, H * 0.54, W, H * 0.46);

  // Layered soft cloud banks with lit tops and shadowed bellies
  for (let cb = 0; cb < 14; cb++) {
    const cx = (cb * 320 + state.time * 12 + hash(cb * 19) * 200) % (W + 400) - 200;
    const cy = H * 0.56 + (cb * 32) % (H * 0.38);
    const cWidth = 280 + hash(cb * 31) * 180;
    const cHeight = 65 + hash(cb * 43) * 45;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + cHeight * 0.3, cWidth * 0.5, cHeight * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();

    const cloudTopGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, cWidth * 0.5);
    cloudTopGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    cloudTopGrad.addColorStop(0.4, 'rgba(220, 230, 245, 0.55)');
    cloudTopGrad.addColorStop(1, 'rgba(180, 200, 220, 0)');
    ctx.fillStyle = cloudTopGrad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, cWidth * 0.5, cHeight * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sun reflection path
  const reflGrad = ctx.createLinearGradient(sunX - 160, H * 0.54, sunX + 160, H);
  reflGrad.addColorStop(0, 'rgba(255, 215, 120, 0.5)');
  reflGrad.addColorStop(0.4, 'rgba(255, 235, 160, 0.3)');
  reflGrad.addColorStop(1, 'rgba(255, 200, 100, 0)');
  ctx.fillStyle = reflGrad;
  ctx.beginPath();
  ctx.moveTo(sunX - 180, H * 0.54);
  ctx.lineTo(sunX + 180, H * 0.54);
  ctx.lineTo(sunX + 320, H);
  ctx.lineTo(sunX - 320, H);
  ctx.closePath();
  ctx.fill();

  // Horizontal shimmer streaks
  ctx.strokeStyle = 'rgba(255, 230, 170, 0.35)';
  ctx.lineWidth = 2;
  for (let y = H * 0.58; y < H; y += 14) {
    const waveShift = Math.sin(state.time * 2.5 + y * 0.12) * 25;
    ctx.beginPath();
    ctx.moveTo(sunX - 220 + waveShift, y);
    ctx.lineTo(sunX + 220 + waveShift, y);
    ctx.stroke();
  }

  // Parallax Clouds (Background)
  if (state.clouds) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    for (const c of state.clouds) {
      const cx = (c.x - state.player.x * 0.2) % (WORLD.w + 400) - 200;
      const cy = c.y * 0.5 + Math.sin(state.time * 0.1 + c.x) * 10;
      ctx.beginPath();
      ctx.arc(cx, cy, c.s, 0, Math.PI * 2);
      ctx.arc(cx + c.s * 0.6, cy - c.s * 0.3, c.s * 0.7, 0, Math.PI * 2);
      ctx.arc(cx + c.s * 1.2, cy, c.s * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 4. CAMERA TRANSFORM (Zoomed out to viewWidth 2650)
  ctx.save();
  const viewW = 2650;
  const scale = W / viewW;
  const camY = state.player.y;

  ctx.translate(W / 2, H / 2);
  ctx.scale(scale, scale);
  ctx.translate(-camX, -camY);

  // Soft contact shadow on cloud sea under each island
  for (let i = 0; i < ISLANDS.length; i++) {
    const isl = ISLANDS[i];
    const liftVal = state.lift ? state.lift[i] : 0;
    const shadowAlpha = 0.4 + liftVal * 0.3;
    const shadowScale = 1.2 + liftVal * 0.2;
    ctx.fillStyle = `rgba(5, 8, 16, ${shadowAlpha})`;
    ctx.beginPath();
    ctx.ellipse(isl.x + 30, isl.y + 80, isl.r * shadowScale, isl.r * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 1. WIND BRIDGES: Capped to nearest-neighbour links per island, raised islands, curved arcs bowing upward, deck ticks, soft glow, animated flowing dashes for current quest route, unopened faint dotted near player.
  const cq = currentQuest(state);
  for (let i = 0; i < ISLANDS.length; i++) {
    const neighbors = ISLAND_NEIGHBORS[i];
    for (const j of neighbors) {
      if (j <= i) continue; // avoid duplicate pairs
      const tA = TOWERS[i * 2];
      const tB = TOWERS[j * 2];
      const posA = getTowerPos(tA);
      const posB = getTowerPos(tB);

      const raisedA = state.targetLift[i] > 0 || (state.lift && state.lift[i] > 0.05);
      const raisedB = state.targetLift[j] > 0 || (state.lift && state.lift[j] > 0.05);
      const isRaisedPair = raisedA && raisedB;

      const isQuestBridge = cq && (cq.island === i || cq.island === j);
      const midDistToPlayer = Math.hypot(state.player.x - (posA.x + posB.x) * 0.5, state.player.y - (posA.y + posB.y) * 0.5);
      const nearPlayer = midDistToPlayer < 900;

      if (!isRaisedPair && !isQuestBridge && !nearPlayer) continue;

      const midX = (posA.x + posB.x) * 0.5;
      const midY = (posA.y + posB.y) * 0.5 - 70 - Math.abs(posA.x - posB.x) * 0.04; // bowing upward

      ctx.save();
      if (isQuestBridge) {
        // Bold, bright, animated with flowing dashes
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.95)';
        ctx.lineWidth = 5.5;
        ctx.setLineDash([14, 10]);
        ctx.lineDashOffset = -state.time * 60;

        // Soft glow
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 15;

        ctx.beginPath();
        ctx.moveTo(posA.x, posA.y);
        ctx.quadraticCurveTo(midX, midY, posB.x, posB.y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.shadowBlur = 0;
      } else if (isRaisedPair) {
        // Soft glow bridge between raised islands
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.8)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(posA.x, posA.y);
        ctx.quadraticCurveTo(midX, midY, posB.x, posB.y);
        ctx.stroke();

        // Inner highlight
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(posA.x, posA.y);
        ctx.quadraticCurveTo(midX, midY, posB.x, posB.y);
        ctx.stroke();
      } else {
        // Unopened bridges faint dotted only near player island
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 8]);
        ctx.beginPath();
        ctx.moveTo(posA.x, posA.y);
        ctx.quadraticCurveTo(midX, midY, posB.x, posB.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Deck ticks along the curve
      if (isRaisedPair || isQuestBridge) {
        ctx.strokeStyle = isQuestBridge ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.5;
        for (let tStep = 0.2; tStep <= 0.8; tStep += 0.2) {
          const bx = (1 - tStep)**2 * posA.x + 2 * (1 - tStep) * tStep * midX + tStep**2 * posB.x;
          const by = (1 - tStep)**2 * posA.y + 2 * (1 - tStep) * tStep * midY + tStep**2 * posB.y;
          ctx.beginPath();
          ctx.moveTo(bx, by - 5);
          ctx.lineTo(bx, by + 5);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  // Bridge pulse animation when tower is lit
  for (const tower of TOWERS) {
    const isLit = state.lit && state.lit.has(tower.id);
    if (state.bridgePulse > 0 && isLit) {
      const tPos = getTowerPos(tower);
      const pulseR = (1 - state.bridgePulse) * 450;
      ctx.save();
      ctx.strokeStyle = `rgba(255, 220, 100, ${state.bridgePulse})`;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(tPos.x, tPos.y, pulseR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 2. TOWER HOOK MOMENT & BEACONS
  for (const tower of TOWERS) {
    const tPos = getTowerPos(tower);
    const isLit = state.lit && state.lit.has(tower.id);
    const isQuestTarget = cq && cq.tower === tower.id;

    ctx.save();
    ctx.translate(tPos.x, tPos.y);

    // Tower base structure
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.moveTo(-18, 28);
    ctx.lineTo(-9, -44);
    ctx.lineTo(9, -44);
    ctx.lineTo(18, 28);
    ctx.closePath();
    ctx.fill();

    if (isLit) {
      // Tall vertical light beam
      const beamH = isQuestTarget ? 1100 : 850;
      const beamW = isQuestTarget ? 90 : 50;
      const beamGrad = ctx.createLinearGradient(0, -44, 0, -beamH);
      beamGrad.addColorStop(0, isQuestTarget ? 'rgba(255, 240, 100, 0.85)' : 'rgba(255, 220, 100, 0.6)');
      beamGrad.addColorStop(1, 'rgba(255, 220, 100, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(-beamW * 0.3, -44);
      ctx.lineTo(beamW * 0.3, -44);
      ctx.lineTo(beamW, -beamH);
      ctx.lineTo(-beamW, -beamH);
      ctx.closePath();
      ctx.fill();

      // Expanding rings at base
      const ringPhase = (state.time * 2 + tower.id * 0.5) % 2;
      const ringR = ringPhase * 70;
      const ringAlpha = Math.max(0, 1 - ringPhase * 0.5);
      ctx.strokeStyle = `rgba(250, 204, 21, ${ringAlpha})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 20, ringR, 0, Math.PI * 2);
      ctx.stroke();

      // Glowing crown at top
      const crownGlow = ctx.createRadialGradient(0, -50, 2, 0, -50, 55);
      crownGlow.addColorStop(0, 'rgba(255, 245, 150, 0.95)');
      crownGlow.addColorStop(0.5, 'rgba(250, 204, 21, 0.6)');
      crownGlow.addColorStop(1, 'rgba(255, 140, 0, 0)');
      ctx.fillStyle = crownGlow;
      ctx.beginPath();
      ctx.arc(0, -50, 55, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, -50, 14, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(0, -44, 11, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // ISLAND BODIES WITH REAL FORM & RISING EDGE GLOW
  for (let i = 0; i < ISLANDS.length; i++) {
    const isl = ISLANDS[i];
    const biome = BIOMES[isl.biome] || BIOMES[0];
    const liftVal = state.lift ? state.lift[i] : 0;
    const liftPx = liftVal * 160;

    const distToPlayer = Math.hypot(state.player.x - isl.x, state.player.y - isl.y);
    const desaturateFactor = Math.min(1, distToPlayer / 2500);

    const nPoints = 32;
    const basePoints = [];
    for (let p = 0; p < nPoints; p++) {
      const angle = (p / nPoints) * Math.PI * 2;
      const wobble = 1 + (hash(i * 73.1 + p * 19.3) * 0.28 - 0.14);
      const rEff = isl.r * wobble;
      const x = Math.cos(angle) * rEff;
      const y = Math.sin(angle) * rEff * 0.48;
      basePoints.push({ x, y });
    }

    function drawIslandPath(ctx, pts, s) {
      const scaled = pts.map(pt => ({ x: pt.x * s, y: pt.y * s }));
      const n = scaled.length;
      ctx.beginPath();
      ctx.moveTo((scaled[0].x + scaled[n-1].x) / 2, (scaled[0].y + scaled[n-1].y) / 2);
      for (let j = 0; j < n; j++) {
        const p0 = scaled[j];
        const p1 = scaled[(j + 1) % n];
        const mx = (p0.x + p1.x) / 2;
        const my = (p0.y + p1.y) / 2;
        ctx.quadraticCurveTo(p0.x, p0.y, mx, my);
      }
      ctx.closePath();
    }

    ctx.save();
    ctx.translate(isl.x, isl.y - liftPx);

    if (liftVal === 0) {
      ctx.globalAlpha = 0.78;
    }

    // Tapered rocky underside
    ctx.fillStyle = biome.cliff;
    ctx.beginPath();
    const startIdx = Math.floor(nPoints * 0.15);
    const endIdx = Math.floor(nPoints * 0.85);
    ctx.moveTo(basePoints[startIdx].x, basePoints[startIdx].y);
    for (let j = startIdx; j <= endIdx; j++) {
      ctx.lineTo(basePoints[j].x, basePoints[j].y);
    }
    ctx.quadraticCurveTo(0, isl.r * 1.1, basePoints[startIdx].x, basePoints[startIdx].y);
    ctx.closePath();
    ctx.fill();

    // Cliff strata bands
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.lineWidth = 2.5;
    for (let band = 0.3; band <= 0.8; band += 0.25) {
      ctx.beginPath();
      ctx.moveTo(-isl.r * 0.6 * (1 - band * 0.5), isl.r * band * 0.5);
      ctx.quadraticCurveTo(0, isl.r * (band * 0.8 + 0.1), isl.r * 0.6 * (1 - band * 0.5), isl.r * band * 0.5);
      ctx.stroke();
    }

    // Hanging roots and crystals in biome accent
    for (let r = 0; r < 8; r++) {
      const rx = (hash(i * 47 + r) - 0.5) * isl.r * 0.8;
      const ry = isl.r * (0.4 + hash(i * 61 + r) * 0.4);
      ctx.fillStyle = (r % 2 === 0) ? biome.accent : biome.decor;
      ctx.beginPath();
      ctx.moveTo(rx - 3, ry);
      ctx.lineTo(rx, ry + 15 + hash(r * 13) * 20);
      ctx.lineTo(rx + 3, ry);
      ctx.closePath();
      ctx.fill();
    }

    // Waterfall or mist fall
    if (i % 2 === 0 || i % 5 === 0) {
      const fallX = isl.r * 0.35;
      const fallY = isl.r * 0.2;
      const waterGrad = ctx.createLinearGradient(fallX, fallY, fallX, fallY + 120);
      waterGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
      waterGrad.addColorStop(0.5, biome.accent);
      waterGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(fallX - 4, fallY, 8, 120 + Math.sin(state.time * 5 + i) * 10);
    }

    // Island top surface
    ctx.fillStyle = biome.top;
    drawIslandPath(ctx, basePoints, 1.0);
    ctx.fill();

    // Biome patchwork fields
    ctx.save();
    drawIslandPath(ctx, basePoints, 1.0);
    ctx.clip();
    for (let tp = 0; tp < 7; tp++) {
      const patchX = (hash(i * 41 + tp * 17) - 0.5) * isl.r * 1.3;
      const patchY = (hash(i * 59 + tp * 23) - 0.5) * isl.r * 0.4;
      const patchR = isl.r * (0.2 + hash(i * 71 + tp * 31) * 0.35);
      const isLighter = hash(i * 83 + tp) > 0.45;
      ctx.fillStyle = isLighter ? 'rgba(255, 255, 255, 0.22)' : 'rgba(0, 0, 0, 0.22)';
      ctx.beginPath();
      ctx.arc(patchX, patchY, patchR, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Beach rim
    ctx.strokeStyle = biome.accent;
    ctx.lineWidth = liftVal > 0 ? 4 : 3;
    drawIslandPath(ctx, basePoints, 0.97);
    ctx.stroke();

    // Raised islands rising edge glow
    if (liftVal > 0) {
      ctx.strokeStyle = 'rgba(255, 240, 120, 0.95)';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 10;
      drawIslandPath(ctx, basePoints, 0.93);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // Contour rings
    ctx.strokeStyle = biome.cliff;
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.4;
    for (const sc of [0.78, 0.62, 0.46]) {
      drawIslandPath(ctx, basePoints, sc);
      ctx.stroke();
    }
    ctx.globalAlpha = liftVal === 0 ? 0.78 : 1.0;

    // Winding path
    ctx.strokeStyle = 'rgba(245, 230, 200, 0.65)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-isl.r * 0.5, isl.r * 0.1);
    ctx.quadraticCurveTo(-isl.r * 0.1, -isl.r * 0.15, isl.r * 0.2, -isl.r * 0.05);
    ctx.quadraticCurveTo(isl.r * 0.4, 0, isl.r * 0.55, -isl.r * 0.2);
    ctx.stroke();

    // Clustered trees, rocks, houses with lit windows
    for (let d = 0; d < 22; d++) {
      const angle = hash(i * 101 + d) * Math.PI * 2;
      const distRatio = Math.sqrt(hash(i * 203 + d)) * 0.82;
      const dx = Math.cos(angle) * isl.r * distRatio;
      const dy = Math.sin(angle) * isl.r * distRatio * 0.46;
      const objType = Math.floor(hash(i * 307 + d) * 4);

      if (objType === 0) {
        ctx.fillStyle = biome.decor;
        ctx.beginPath();
        ctx.arc(dx, dy - 10, 12 + hash(d) * 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#261c14';
        ctx.fillRect(dx - 2.5, dy, 5, 12);
      } else if (objType === 1) {
        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.moveTo(dx - 9, dy + 8);
        ctx.lineTo(dx, dy - 14);
        ctx.lineTo(dx + 10, dy + 8);
        ctx.closePath();
        ctx.fill();
      } else if (objType === 2) {
        ctx.fillStyle = biome.accent;
        ctx.beginPath();
        ctx.moveTo(dx, dy - 14);
        ctx.lineTo(dx + 6, dy + 2);
        ctx.lineTo(dx, dy + 10);
        ctx.lineTo(dx - 6, dy + 2);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = '#b45309';
        ctx.fillRect(dx - 8, dy - 8, 16, 14);
        ctx.fillStyle = '#991b1b';
        ctx.beginPath();
        ctx.moveTo(dx - 10, dy - 8);
        ctx.lineTo(dx, dy - 18);
        ctx.lineTo(dx + 10, dy - 8);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.fillRect(dx - 3, dy - 4, 6, 6);
      }
    }

    if (desaturateFactor > 0.3) {
      ctx.fillStyle = `rgba(100, 120, 150, ${(desaturateFactor - 0.3) * 0.4})`;
      drawIslandPath(ctx, basePoints, 1.05);
      ctx.fill();
    }

    ctx.restore();

    const fontSize = distToPlayer > 1500 ? 11 : 13;
    labelRequests.push({
      type: 'island',
      priority: 2,
      text: isl.name,
      worldX: isl.x,
      worldY: isl.y - liftPx - isl.r * 0.48 - 28,
      fontSize,
      style: 'pill',
      accent: biome.accent
    });
  }

  // LANDMARKS
  const sortedLandmarks = [...LANDMARKS].map(lm => {
    const isl = ISLANDS[lm.island];
    const lx = isl.x + lm.dx;
    const ly = isl.y + lm.dy;
    const d = Math.hypot(state.player.x - lx, state.player.y - ly);
    return { ...lm, lx, ly, d };
  }).sort((a, b) => a.d - b.d);

  for (let i = 0; i < sortedLandmarks.length; i++) {
    const lm = sortedLandmarks[i];

    ctx.save();
    ctx.translate(lm.lx, lm.ly);

    ctx.font = '20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(lm.icon, 0, 0);
    ctx.restore();

    if (lm.d < 600) {
      labelRequests.push({
        type: 'landmark',
        priority: 3,
        text: lm.name,
        worldX: lm.lx,
        worldY: lm.ly - 22,
        fontSize: 11,
        style: 'plain',
        accent: 'rgba(255, 255, 255, 0.9)'
      });
    }
  }

  // NPCS & SPEECH
  const npcList = NPCS.map(npc => {
    const isl = ISLANDS[npc.island];
    const nx = isl.x + 40;
    const ny = isl.y - 30;
    const dist = Math.hypot(state.player.x - nx, state.player.y - ny);
    return { ...npc, nx, ny, dist };
  }).sort((a, b) => a.dist - b.dist);

  for (let i = 0; i < npcList.length; i++) {
    const npc = npcList[i];

    ctx.save();
    ctx.translate(npc.nx, npc.ny);

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (npc.dist < 180) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, -22, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-10, -32, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(10, -32, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (npc.dist < 180) {
      const isSpeech = (i < 2 && npc.dist < 120);
      const text = isSpeech ? `${npc.name}: "${npc.line}"` : npc.name;
      labelRequests.push({
        type: 'npc',
        priority: 4,
        text,
        worldX: npc.nx,
        worldY: npc.ny - 48,
        fontSize: 11,
        style: 'plain',
        accent: isSpeech ? '#fde047' : '#ffffff'
      });
    }
  }

  // QUEST TARGET
  if (cq) {
    const tIsl = ISLANDS[cq.island];
    const ringR = 60 + Math.sin(state.time * 6) * 14;

    ctx.save();
    ctx.translate(tIsl.x, tIsl.y);

    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(0, 0, ringR, 0, Math.PI * 2);
    ctx.stroke();

    const qBeam = ctx.createLinearGradient(0, 0, 0, -700);
    qBeam.addColorStop(0, 'rgba(250, 204, 21, 0.7)');
    qBeam.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = qBeam;
    ctx.fillRect(-20, -700, 40, 700);

    ctx.restore();

    const distToQ = Math.round(Math.hypot(state.player.x - tIsl.x, state.player.y - tIsl.y));
    labelRequests.push({
      type: 'quest',
      priority: 1,
      text: `⭐ ${cq.title} (${distToQ}u)`,
      worldX: tIsl.x,
      worldY: tIsl.y - ringR - 20,
      fontSize: 12,
      style: 'plain',
      accent: '#facc15'
    });
  }

  // PARTICLES
  if (state.particles) {
    for (const pt of state.particles) {
      ctx.fillStyle = pt.color || '#ffb703';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. PLAYER HERO & VEHICLES
  const p = state.player;
  ctx.save();
  ctx.translate(p.x, p.y);

  // Soft shadow at feet
  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 16, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  if (p.mode === 'foot') {
    // Scarf / cape trailing behind player
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.quadraticCurveTo(-p.dir * 32, 6, -p.dir * 45, -4);
    ctx.lineTo(-p.dir * 35, 12);
    ctx.closePath();
    ctx.fill();

    // Distinct character body
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head / helmet
    ctx.fillStyle = '#fbcfe8';
    ctx.beginPath();
    ctx.arc(0, -22, 11, 0, Math.PI * 2);
    ctx.fill();

    // Direction indicator
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(p.dir * 3 - 3, -25, 6, 4);
  } else {
    const vDef = VEHICLES[p.vehicle] || VEHICLES[0];
    
    ctx.fillStyle = p.vehicle >= 2 ? '#3b82f6' : '#d97706';
    ctx.beginPath();
    ctx.ellipse(0, 4, 34, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = '28px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(vDef.icon, 0, -4);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.lineTo(-p.vx * 0.25, 32);
    ctx.stroke();
  }

  ctx.fillStyle = '#38bdf8';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -46);
  ctx.lineTo(-9, -60);
  ctx.lineTo(9, -60);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
  ctx.restore();

  processAndDrawLabels(ctx, labelRequests, camX, camY, scale, W, H);

  // ==========================================
  // SCREEN-SPACE HUD & PANELS
  // ==========================================

  // 1. TOP-LEFT TITLE PLATE: "SKYWARD ISLES" + compact depth strip under it
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(20, 20, 350, 58, 14);
  ctx.fill();
  ctx.stroke();

  ctx.font = 'bold 14px sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('⚡ SKYWARD ISLES', 34, 28);

  ctx.font = 'bold 10px sans-serif';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('12 ISLANDS - 24 TOWERS - 144 QUESTS - 288 BRIDGES', 34, 48);
  ctx.restore();

  // TOP-RIGHT COUNTERS: towers/raised/bridges and quests done/total
  ctx.save();
  const cTowers = towersLit(state);
  const cIslands = islandsRaised(state);
  const cBridges = bridgesOpen(state);
  const cQuests = Math.min(144, state.questIndex);
  const cCoins = state.coins;

  const hudText = `🗼 ${cTowers}/24   🏝️ ${cIslands}/12   🌉 ${cBridges}/288   📜 Quests ${cQuests}/144   🪙 ${cCoins}`;
  ctx.font = 'bold 12px sans-serif';
  const hudW = ctx.measureText(hudText).width + 36;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(W - hudW - 20, 20, hudW, 42, 21);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#38bdf8';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(hudText, W - 38, 41);
  ctx.restore();

  // 2. QUEST TRACKER PANEL (Bottom-Left): Chapter and kind icon, current title, objective, progress, next two upcoming, reward & coins
  ctx.save();
  const activeQ = currentQuest(state);
  const qCardW = 360;
  const qCardH = 150;
  const qX = 20;
  const qY = H - qCardH - 20;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(qX, qY, qCardW, qCardH, 14);
  ctx.fill();
  ctx.stroke();

  const kindObj = activeQ ? QUEST_KINDS.find(k => k.key === activeQ.kind) : null;
  const kindIcon = kindObj ? kindObj.icon : '👑';
  const chapterNum = activeQ ? activeQ.chapter : 12;

  ctx.font = 'bold 11px sans-serif';
  ctx.fillStyle = '#facc15';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(`CHAPTER ${chapterNum} • ${kindIcon} ${activeQ ? kindObj?.label : 'COMPLETE'}`, qX + 14, qY + 12);

  if (activeQ) {
    ctx.font = 'bold 13px sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(activeQ.title, qX + 14, qY + 32);

    ctx.font = '11px sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(activeQ.desc, qX + 14, qY + 52);

    const qNum = Math.min(144, state.questIndex + 1);
    ctx.font = 'bold 11px sans-serif';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`Progress: Quest ${qNum} of 144`, qX + 14, qY + 70);

    const n1 = QUESTS[state.questIndex + 1];
    const n2 = QUESTS[state.questIndex + 2];
    const nextStr = `Next: ${n1 ? n1.title : 'None'} ${n2 ? '• ' + n2.title : ''}`;
    ctx.font = '10px sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.fillText(nextStr.substring(0, 58), qX + 14, qY + 90);

    ctx.font = 'bold 11px sans-serif';
    ctx.fillStyle = '#fde047';
    ctx.fillText(`Reward: 🎁 ${activeQ.reward} | 🪙 +${activeQ.coins} Coins`, qX + 14, qY + 114);
  } else {
    ctx.font = '13px sans-serif';
    ctx.fillStyle = '#22c55e';
    ctx.fillText('All Quests Completed! 144/144', qX + 14, qY + 50);
    ctx.font = '11px sans-serif';
    ctx.fillStyle = '#fde047';
    ctx.fillText('Final Crown Unlocked • Explore Freely', qX + 14, qY + 74);
  }
  ctx.restore();

  // 3. MINIMAP (Bottom-Right): island dots in biome colors, raised islands ringed, faint route line from player to quest island, quest marker star, player arrow, tiny island initial labels only for raised islands if they fit without overlap.
  ctx.save();
  const mapW = 280;
  const mapH = 200;
  const mapX = W - mapW - 20;
  const mapY = H - mapH - 20;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(mapX, mapY, mapW, mapH, 14);
  ctx.fill();
  ctx.stroke();

  const mScaleX = (mapW - 30) / WORLD.w;
  const mScaleY = (mapH - 30) / WORLD.h;
  const mOffX = mapX + 15;
  const mOffY = mapY + 15;

  // Faint route line from player to quest island
  if (activeQ) {
    const tIsl = ISLANDS[activeQ.island];
    const pmx = mOffX + state.player.x * mScaleX;
    const pmy = mOffY + state.player.y * mScaleY;
    const qmx = mOffX + tIsl.x * mScaleX;
    const qmy = mOffY + tIsl.y * mScaleY;

    ctx.strokeStyle = 'rgba(250, 204, 21, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pmx, pmy);
    ctx.lineTo(qmx, qmy);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  for (let i = 0; i < ISLANDS.length; i++) {
    const isl = ISLANDS[i];
    const biome = BIOMES[isl.biome] || BIOMES[0];
    const mx = mOffX + isl.x * mScaleX;
    const my = mOffY + isl.y * mScaleY;
    const mr = Math.max(4, isl.r * mScaleX * 0.5);
    const isRaised = state.targetLift[i] > 0 || (state.lift && state.lift[i] > 0.05);

    ctx.fillStyle = biome.top;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();

    if (isRaised) {
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(mx, my, mr + 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (activeQ && activeQ.island === i) {
      // Quest marker star
      ctx.fillStyle = '#facc15';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('⭐', mx, my - mr - 8);
    }

    // Tiny island initial labels only for raised islands if they fit
    if (isRaised) {
      const initials = isl.name.split(' ').map(w => w[0]).join('').substring(0, 3);
      ctx.font = '8px sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(initials, mx, my);
    }
  }

  for (const tower of TOWERS) {
    if (state.lit && state.lit.has(tower.id)) {
      const tPos = getTowerPos(tower);
      const mx = mOffX + tPos.x * mScaleX;
      const my = mOffY + tPos.y * mScaleY;
      ctx.fillStyle = '#facc15';
      ctx.fillRect(mx - 1.5, my - 1.5, 3, 3);
    }
  }

  // Player arrow / indicator on minimap
  const pmx = mOffX + state.player.x * mScaleX;
  const pmy = mOffY + state.player.y * mScaleY;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(pmx, pmy, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.font = 'bold 10px sans-serif';
  ctx.fillStyle = '#38bdf8';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillText('N ▲', mapX + mapW - 10, mapY + 8);

  ctx.restore();

  // BOTTOM-CENTER: Controls Hint (ensured no overlap with quest tracker panel which ends at y = H - 20)
  ctx.save();
  const hintText = '[WASD/Arrows] Move | [E/Space] Ignite Tower | [1-4] Vehicle | [R] Action';
  ctx.font = '11px sans-serif';
  const hintW = ctx.measureText(hintText).width + 28;
  const hintX = (W - hintW) / 2;
  const hintY = H - 30;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(hintX, hintY, hintW, 24, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(hintText, W / 2, hintY + 12);
  ctx.restore();

  // 4. BANNER (Compact pill below top HUD)
  if (state.bannerT > 0 && state.banner) {
    ctx.save();
    ctx.font = 'bold 12px sans-serif';
    const maxBannerW = W * 0.55;
    let bText = state.banner;
    let tMetrics = ctx.measureText(bText);
    if (tMetrics.width > maxBannerW - 40) {
      while (bText.length > 10 && ctx.measureText(bText + '...').width > maxBannerW - 40) {
        bText = bText.slice(0, -1);
      }
      bText += '...';
      tMetrics = ctx.measureText(bText);
    }
    const bW = tMetrics.width + 40;
    const bX = (W - bW) / 2;
    const bY = 76;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bX, bY, bW, 34, 17);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#facc15';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(bText, W / 2, bY + 17);
    ctx.restore();
  }
}
