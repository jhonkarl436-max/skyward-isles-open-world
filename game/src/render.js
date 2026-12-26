import { TITLE, WORLD, ISLANDS, TOWERS, LANDMARKS, QUESTS, VEHICLES, NPCS, BIOMES, QUEST_KINDS, FACTIONS, WEATHER_ROUTES, CRAFTING, COLLECTIBLES, BOSSES } from './config.js';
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

  labelRequests.sort((a, b) => a.priority - b.priority);

  const placedBoxes = [];
  const placedLabels = [];

  const margin = 15;
  const topHUDHeight = 85;
  const qRect = { x: 20, y: H - 180, w: 340, h: 150 };
  const mRect = { x: W - 280, y: H - 200, w: 260, h: 180 };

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
      { x: anchorX - w / 2, y: anchorY - h - 12 },
      { x: anchorX - w / 2, y: anchorY + 12 },
      { x: anchorX - w - 12, y: anchorY - h / 2 },
      { x: anchorX + 12, y: anchorY - h / 2 }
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

    if (shiftDist > 20) {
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
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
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
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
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

const ISLAND_NEIGHBORS = ISLANDS.map((isl, i) => {
  const sorted = ISLANDS.map((other, j) => ({
    j,
    d: i === j ? Infinity : Math.hypot(isl.x - other.x, isl.y - other.y)
  })).sort((a, b) => a.d - b.d);
  return [sorted[0].j, sorted[1].j];
});

export function draw(ctx, state, W, H) {
  const labelRequests = [];

  // Sky gradient & stars
  const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
  skyGrad.addColorStop(0, '#0a0d2e');
  skyGrad.addColorStop(0.3, '#10647c');
  skyGrad.addColorStop(0.5, '#4a284e');
  skyGrad.addColorStop(0.58, '#e07a36');
  skyGrad.addColorStop(1, '#9a450b');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, H);

  for (let s = 0; s < 50; s++) {
    const sx = (hash(s * 13.1) * W);
    const sy = (hash(s * 17.3) * (H * 0.42));
    const starAlpha = Math.max(0, 1 - (sy / (H * 0.42))) * (0.3 + 0.7 * hash(s * 23.5));
    const twinkle = 0.5 + 0.5 * Math.sin(state.time * 2 + s * 5);
    ctx.fillStyle = `rgba(255, 255, 255, ${starAlpha * twinkle})`;
    const sSize = hash(s * 31.7) > 0.8 ? 2 : 1;
    ctx.fillRect(sx, sy, sSize, sSize);
  }

  // Dawn horizon sun disc at about 45% height (H * 0.45)
  const sunX = W * 0.72;
  const sunY = H * 0.45;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 5, sunX, sunY, 280);
  sunGlow.addColorStop(0, 'rgba(255, 245, 190, 0.95)');
  sunGlow.addColorStop(0.4, 'rgba(245, 158, 11, 0.5)');
  sunGlow.addColorStop(1, 'rgba(217, 119, 6, 0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 280, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fffef0';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 40, 0, Math.PI * 2);
  ctx.fill();

  const camX = state.player.x;

  function drawFloatingIslandSilhouetteRange(ctx, camX, factor, baselineY, scaleH, colorTop, colorBase, seedOffset) {
    ctx.fillStyle = colorTop;
    ctx.beginPath();
    const wrapWidth = W + 200;
    const shift = (camX * factor) % wrapWidth;

    for (let wrap = -1; wrap <= 1; wrap++) {
      const offsetX = wrap * wrapWidth - shift;
      for (let x = 0; x <= wrapWidth; x += 30) {
        const wx = x + camX * factor + seedOffset;
        const topH = Math.sin(wx * 0.003) * 18 + Math.cos(wx * 0.007) * 10;
        const py = baselineY - topH;
        if (x === 0 && wrap === -1) ctx.moveTo(offsetX + x, py);
        else ctx.lineTo(offsetX + x, py);
      }
      for (let x = wrapWidth; x >= 0; x -= 30) {
        const wx = x + camX * factor + seedOffset;
        const bottomH = baselineY + scaleH + Math.sin(wx * 0.004) * 12;
        ctx.lineTo(offsetX + x, bottomH);
      }
    }
    ctx.closePath();
    ctx.fill();
  }

  drawFloatingIslandSilhouetteRange(ctx, camX, 0.04, H * 0.46, 45, 'rgba(55, 71, 98, 0.8)', 'rgba(30, 41, 59, 0.8)', 100);
  drawFloatingIslandSilhouetteRange(ctx, camX, 0.10, H * 0.50, 50, 'rgba(30, 41, 59, 0.9)', 'rgba(15, 23, 42, 0.9)', 500);

  // Distant silhouettes with lit windows (no background ellipses wider than 160px)
  for (let x = -100; x <= W + 100; x += 100) {
    const shift2 = (camX * 0.10) % (W + 200);
    const renderX = x - (shift2 % 100);
    if (renderX >= -50 && renderX <= W + 50) {
      const wx = renderX + camX * 0.10 + 500;
      const topH = Math.sin(wx * 0.003) * 18 + Math.cos(wx * 0.007) * 10;
      const baseY = H * 0.50 - topH;
      if (Math.sin(wx * 0.015) > 0.2) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(renderX - 4, baseY - 20, 8, 20);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(renderX - 1.5, baseY - 14, 3, 5);
      }
    }
  }

  drawFloatingIslandSilhouetteRange(ctx, camX, 0.18, H * 0.53, 55, 'rgba(15, 23, 42, 0.98)', 'rgba(10, 14, 25, 0.98)', 900);

  // Lower cloud sea of many small warm puffs (width at most 140px, alpha at most 0.35) with shimmer streaks
  const cloudSeaGrad = ctx.createLinearGradient(0, H * 0.52, 0, H);
  cloudSeaGrad.addColorStop(0, 'rgba(50, 65, 90, 0.85)');
  cloudSeaGrad.addColorStop(0.3, 'rgba(30, 42, 62, 0.9)');
  cloudSeaGrad.addColorStop(0.7, 'rgba(18, 26, 42, 0.95)');
  cloudSeaGrad.addColorStop(1, 'rgba(10, 14, 24, 1.0)');
  ctx.fillStyle = cloudSeaGrad;
  ctx.fillRect(0, H * 0.52, W, H * 0.48);

  for (let cb = 0; cb < 16; cb++) {
    const cx = (cb * 300 + state.time * 6 + hash(cb * 19) * 200) % (W + 300) - 150;
    const cy = H * 0.54 + (cb * 28) % (H * 0.38);
    const cWidth = 60 + hash(cb * 31) * 80; // at most 140px
    const cHeight = 20 + hash(cb * 43) * 15;

    const cloudTopGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, cWidth * 0.45);
    cloudTopGrad.addColorStop(0, 'rgba(235, 245, 255, 0.35)'); // alpha at most 0.35
    cloudTopGrad.addColorStop(0.6, 'rgba(190, 210, 235, 0.2)');
    cloudTopGrad.addColorStop(1, 'rgba(150, 175, 200, 0)');
    ctx.fillStyle = cloudTopGrad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, cWidth * 0.45, cHeight * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Shimmer streaks on cloud sea
  ctx.strokeStyle = 'rgba(255, 235, 180, 0.3)';
  ctx.lineWidth = 1;
  for (let sStr = 0; sStr < 10; sStr++) {
    const sx = (sStr * 140 + state.time * 15 + hash(sStr * 29) * 100) % W;
    const sy = H * 0.56 + (sStr * 35) % (H * 0.35);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 50 + hash(sStr * 37) * 40, sy);
    ctx.stroke();
  }

  const reflGrad = ctx.createLinearGradient(sunX - 140, H * 0.52, sunX + 140, H);
  reflGrad.addColorStop(0, 'rgba(255, 220, 130, 0.3)');
  reflGrad.addColorStop(0.5, 'rgba(255, 240, 170, 0.15)');
  reflGrad.addColorStop(1, 'rgba(255, 200, 100, 0)');
  ctx.fillStyle = reflGrad;
  ctx.beginPath();
  ctx.moveTo(sunX - 140, H * 0.52);
  ctx.lineTo(sunX + 140, H * 0.52);
  ctx.lineTo(sunX + 260, H);
  ctx.lineTo(sunX - 260, H);
  ctx.closePath();
  ctx.fill();

  // Camera transform
  ctx.save();
  const viewW = 2650;
  const scale = W / viewW;
  const camY = state.player.y;

  ctx.translate(W / 2, H / 2);
  ctx.scale(scale, scale);
  ctx.translate(-camX, -camY);

  // Contact shadow under each island
  for (let i = 0; i < ISLANDS.length; i++) {
    const isl = ISLANDS[i];
    const liftVal = state.lift ? state.lift[i] : 0;
    const shadowAlpha = 0.5 + liftVal * 0.3;
    ctx.fillStyle = `rgba(2, 5, 12, ${shadowAlpha})`;
    ctx.beginPath();
    ctx.ellipse(isl.x + 15, isl.y + 70, isl.r * 1.15, isl.r * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Weather route arcs
  for (let wr = 0; wr < WEATHER_ROUTES.length; wr++) {
    const route = WEATHER_ROUTES[wr];
    const fromIsl = ISLANDS.find(isl => isl.id === route.from);
    const toIsl = ISLANDS.find(isl => isl.id === route.to);
    if (!fromIsl || !toIsl) continue;

    const mx = (fromIsl.x + toIsl.x) * 0.5;
    const my = (fromIsl.y + toIsl.y) * 0.5 - 100 - (wr % 3) * 25;

    const routeColors = ['#38bdf8', '#facc15', '#f43f5e', '#a855f7', '#10b981', '#fb923c'];
    const rColor = routeColors[wr % routeColors.length];

    ctx.save();
    ctx.strokeStyle = rColor;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(fromIsl.x, fromIsl.y);
    ctx.quadraticCurveTo(mx, my, toIsl.x, toIsl.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const glyphs = ['⚡', '❄', '🌊', '💨', '🌀', '☀️', '🔥', '✨'];
    const gIcon = glyphs[wr % glyphs.length];
    ctx.save();
    ctx.font = '16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(gIcon, mx, my);
    ctx.restore();
  }

  // Wind bridges
  const cq = currentQuest(state);
  for (let i = 0; i < ISLANDS.length; i++) {
    const neighbors = ISLAND_NEIGHBORS[i];
    for (const j of neighbors) {
      if (j <= i) continue;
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
      const midY = (posA.y + posB.y) * 0.5 - 60 - Math.abs(posA.x - posB.x) * 0.04;

      ctx.save();
      if (isQuestBridge) {
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.95)';
        ctx.lineWidth = 6;
        ctx.setLineDash([14, 10]);
        ctx.lineDashOffset = -state.time * 60;
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.moveTo(posA.x, posA.y);
        ctx.quadraticCurveTo(midX, midY, posB.x, posB.y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.shadowBlur = 0;
      } else if (isRaisedPair) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(posA.x, posA.y);
        ctx.quadraticCurveTo(midX, midY, posB.x, posB.y);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(posA.x, posA.y);
        ctx.quadraticCurveTo(midX, midY, posB.x, posB.y);
        ctx.stroke();
      } else {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 8]);
        ctx.beginPath();
        ctx.moveTo(posA.x, posA.y);
        ctx.quadraticCurveTo(midX, midY, posB.x, posB.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
  }

  // Towers & Beacons
  for (const tower of TOWERS) {
    const tPos = getTowerPos(tower);
    const isLit = state.lit && state.lit.has(tower.id);
    const isQuestTarget = cq && cq.tower === tower.id;

    ctx.save();
    ctx.translate(tPos.x, tPos.y);

    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.moveTo(-16, 24);
    ctx.lineTo(-8, -40);
    ctx.lineTo(8, -40);
    ctx.lineTo(16, 24);
    ctx.closePath();
    ctx.fill();

    if (isLit) {
      const beamH = isQuestTarget ? 1000 : 750;
      const beamW = isQuestTarget ? 80 : 45;
      const beamGrad = ctx.createLinearGradient(0, -40, 0, -beamH);
      beamGrad.addColorStop(0, isQuestTarget ? 'rgba(255, 240, 100, 0.85)' : 'rgba(255, 220, 100, 0.6)');
      beamGrad.addColorStop(1, 'rgba(255, 220, 100, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(-beamW * 0.3, -40);
      ctx.lineTo(beamW * 0.3, -40);
      ctx.lineTo(beamW, -beamH);
      ctx.lineTo(-beamW, -beamH);
      ctx.closePath();
      ctx.fill();

      const crownGlow = ctx.createRadialGradient(0, -45, 2, 0, -45, 50);
      crownGlow.addColorStop(0, 'rgba(255, 245, 150, 0.95)');
      crownGlow.addColorStop(0.5, 'rgba(250, 204, 21, 0.6)');
      crownGlow.addColorStop(1, 'rgba(255, 140, 0, 0)');
      ctx.fillStyle = crownGlow;
      ctx.beginPath();
      ctx.arc(0, -45, 50, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, -45, 12, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(0, -40, 10, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // Island bodies: compressed top surface vertically about 0.5 scale, tapered rocky cliff underside narrowing to a point 80-130px below center with strata and hanging crystals, rim light; towers/trees/houses stand vertically from top.
  for (let i = 0; i < ISLANDS.length; i++) {
    const isl = ISLANDS[i];
    const biome = BIOMES[isl.biome] || BIOMES[0];
    const faction = FACTIONS[i % FACTIONS.length];
    const liftVal = state.lift ? state.lift[i] : 0;
    const liftPx = liftVal * 140;

    const distToPlayer = Math.hypot(state.player.x - isl.x, state.player.y - isl.y);
    const desaturateFactor = Math.min(1, distToPlayer / 2500);

    const nPoints = 32;
    const basePoints = [];
    for (let p = 0; p < nPoints; p++) {
      const angle = (p / nPoints) * Math.PI * 2;
      const wobble = 1 + (hash(i * 73.1 + p * 19.3) * 0.24 - 0.12);
      const rEff = isl.r * wobble;
      const x = Math.cos(angle) * rEff;
      const y = Math.sin(angle) * rEff * 0.5; // compressed top surface vertically about 0.5 scale
      basePoints.push({ x, y });
    }

    function drawIslandTop(ctx, pts) {
      const n = pts.length;
      ctx.beginPath();
      ctx.moveTo((pts[0].x + pts[n-1].x) / 2, (pts[0].y + pts[n-1].y) / 2);
      for (let j = 0; j < n; j++) {
        const p0 = pts[j];
        const p1 = pts[(j + 1) % n];
        const mx = (p0.x + p1.x) / 2;
        const my = (p0.y + p1.y) / 2;
        ctx.quadraticCurveTo(p0.x, p0.y, mx, my);
      }
      ctx.closePath();
    }

    ctx.save();
    ctx.translate(isl.x, isl.y - liftPx);

    if (liftVal === 0) {
      ctx.globalAlpha = 0.85;
    }

    // Tapered rocky cliff underside narrowing to a point 80-130px below center with strata and hanging crystals
    const pointDepth = 95 + (i % 5) * 8; // 80-130px below center
    ctx.fillStyle = biome.cliff;
    ctx.beginPath();
    const startIdx = Math.floor(nPoints * 0.12);
    const endIdx = Math.floor(nPoints * 0.88);
    ctx.moveTo(basePoints[startIdx].x, basePoints[startIdx].y);
    for (let j = startIdx; j <= endIdx; j++) {
      ctx.lineTo(basePoints[j].x, basePoints[j].y);
    }
    // Narrowing to a point below center
    ctx.lineTo(0, pointDepth);
    ctx.closePath();
    ctx.fill();

    // Strata lines on cliff
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.lineWidth = 2.5;
    for (let band = 0.3; band <= 0.85; band += 0.2) {
      ctx.beginPath();
      ctx.moveTo(-isl.r * 0.5 * (1 - band * 0.5), isl.r * band * 0.4);
      ctx.quadraticCurveTo(0, pointDepth * band * 0.7, isl.r * 0.5 * (1 - band * 0.5), isl.r * band * 0.4);
      ctx.stroke();
    }

    // Hanging crystals on underside
    for (let cCr = 0; cCr < 6; cCr++) {
      const crx = (hash(i * 37 + cCr * 13) - 0.5) * isl.r * 0.7;
      const cry = pointDepth * (0.4 + hash(i * 53 + cCr * 17) * 0.45);
      ctx.fillStyle = biome.accent;
      ctx.beginPath();
      ctx.moveTo(crx - 4, cry);
      ctx.lineTo(crx, cry + 18 + hash(cCr * 11) * 16);
      ctx.lineTo(crx + 4, cry);
      ctx.closePath();
      ctx.fill();
    }

    // Island top surface
    ctx.fillStyle = biome.top;
    drawIslandTop(ctx, basePoints);
    ctx.fill();

    // Rim light
    ctx.strokeStyle = biome.accent;
    ctx.lineWidth = 4;
    const innerPoints = basePoints.map(pt => ({ x: pt.x * 0.96, y: pt.y * 0.96 }));
    drawIslandTop(ctx, innerPoints);
    ctx.stroke();

    if (liftVal > 0) {
      ctx.strokeStyle = 'rgba(255, 240, 120, 0.95)';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 10;
      drawIslandTop(ctx, innerPoints);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // Faction banner / flag
    const flagX = isl.r * 0.35;
    const flagY = -isl.r * 0.15;
    ctx.fillStyle = '#64748b';
    ctx.fillRect(flagX - 2, flagY - 30, 4, 30);
    ctx.fillStyle = faction.color;
    ctx.beginPath();
    ctx.moveTo(flagX + 2, flagY - 30);
    ctx.lineTo(flagX + 24, flagY - 22);
    ctx.lineTo(flagX + 2, flagY - 14);
    ctx.closePath();
    ctx.fill();

    // Vertical towers, trees, houses standing vertically from top
    for (let d = 0; d < 26; d++) {
      const angle = hash(i * 101 + d) * Math.PI * 2;
      const distRatio = Math.sqrt(hash(i * 203 + d)) * 0.8;
      const dx = Math.cos(angle) * isl.r * distRatio;
      const dy = Math.sin(angle) * isl.r * distRatio * 0.5;
      const objType = Math.floor(hash(i * 307 + d) * 4);

      if (objType === 0) {
        ctx.fillStyle = biome.decor;
        ctx.beginPath();
        ctx.arc(dx, dy - 8, 10 + hash(d) * 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#261c14';
        ctx.fillRect(dx - 2, dy, 4, 10);
      } else if (objType === 1) {
        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.moveTo(dx - 8, dy + 6);
        ctx.lineTo(dx, dy - 12);
        ctx.lineTo(dx + 8, dy + 6);
        ctx.closePath();
        ctx.fill();
      } else if (objType === 2) {
        ctx.fillStyle = biome.accent;
        ctx.beginPath();
        ctx.moveTo(dx, dy - 12);
        ctx.lineTo(dx + 5, dy + 2);
        ctx.lineTo(dx, dy + 8);
        ctx.lineTo(dx - 5, dy + 2);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = '#b45309';
        ctx.fillRect(dx - 7, dy - 6, 14, 12);
        ctx.fillStyle = '#991b1b';
        ctx.beginPath();
        ctx.moveTo(dx - 9, dy - 6);
        ctx.lineTo(dx, dy - 15);
        ctx.lineTo(dx + 9, dy - 6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.fillRect(dx - 2.5, dy - 3, 5, 5);
      }
    }

    ctx.restore();

    const fontSize = distToPlayer > 1500 ? 11 : 13;
    labelRequests.push({
      type: 'island',
      priority: 2,
      text: `${isl.name} [${faction.name}]`,
      worldX: isl.x,
      worldY: isl.y - liftPx - isl.r * 0.5 - 28,
      fontSize,
      style: 'pill',
      accent: biome.accent
    });
  }

  // Landmarks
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
        accent: 'rgba(255, 255, 255, 0.95)'
      });
    }
  }

  // NPCs
  const npcList = NPCS.map(npc => {
    const isl = ISLANDS[npc.island];
    const nx = isl.x + 35;
    const ny = isl.y - 25;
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
    ctx.restore();

    if (npc.dist < 180) {
      const isSpeech = (i < 2 && npc.dist < 120);
      const text = isSpeech ? `${npc.name}: "${npc.line}"` : npc.name;
      labelRequests.push({
        type: 'npc',
        priority: 4,
        text,
        worldX: npc.nx,
        worldY: npc.ny - 45,
        fontSize: 11,
        style: 'plain',
        accent: isSpeech ? '#fde047' : '#ffffff'
      });
    }
  }

  // HERO MOMENT: Giant ring gate radius about 100px above hero/current island with central tower and one soft-gradient light beam (not solid yellow pillar), orbiting islets.
  if (cq) {
    const tIsl = ISLANDS[cq.island];
    const ringR = 100; // radius about 100px above hero/current island

    ctx.save();
    ctx.translate(tIsl.x, tIsl.y);

    // Giant ring gate
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.95)';
    ctx.lineWidth = 5;
    ctx.shadowColor = '#facc15';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(0, -30, ringR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // One soft-gradient light beam (not solid yellow pillar)
    const qBeam = ctx.createLinearGradient(0, -30, 0, -850);
    qBeam.addColorStop(0, 'rgba(250, 204, 21, 0.7)');
    qBeam.addColorStop(0.5, 'rgba(250, 204, 21, 0.35)');
    qBeam.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = qBeam;
    ctx.fillRect(-35, -850, 70, 820);

    // Orbiting islets around ring gate
    for (let o = 0; o < 4; o++) {
      const oAngle = state.time * 1.5 + o * (Math.PI / 2);
      const ox = Math.cos(oAngle) * (ringR + 25);
      const oy = -30 + Math.sin(oAngle) * 35;
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.ellipse(ox, oy, 16, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(ox - 2, oy - 16, 4, 16);
    }

    ctx.restore();

    const distToQ = Math.round(Math.hypot(state.player.x - tIsl.x, state.player.y - tIsl.y));
    labelRequests.push({
      type: 'quest',
      priority: 1,
      text: `⭐ [Chapter ${cq.chapter}] ${cq.title} (${distToQ}u)`,
      worldX: tIsl.x,
      worldY: tIsl.y - ringR - 50,
      fontSize: 13,
      style: 'plain',
      accent: '#facc15'
    });
  }

  if (state.particles) {
    for (const pt of state.particles) {
      ctx.fillStyle = pt.color || '#ffb703';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // PLAYER: Player skiff at least 90px wide, big sail, standing character, foreground.
  const p = state.player;
  ctx.save();
  ctx.translate(p.x, p.y);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
  ctx.beginPath();
  ctx.ellipse(0, 10, 48, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  const vDef = VEHICLES[p.vehicle] || VEHICLES[1];

  // Skiff hull at least 90px wide (e.g. radius X = 50, width 100px)
  ctx.fillStyle = p.vehicle >= 2 ? '#3b82f6' : '#d97706';
  ctx.beginPath();
  ctx.ellipse(0, 6, 52, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Big mast & big sail
  ctx.fillStyle = '#64748b';
  ctx.fillRect(-3, -55, 6, 61);

  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.moveTo(3, -52);
  ctx.lineTo(55, -32);
  ctx.lineTo(3, -12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Standing character on skiff foreground
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.ellipse(-12, -18, 10, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fbcfe8';
  ctx.beginPath();
  ctx.arc(-12, -38, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '24px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(vDef.icon, 14, -4);

  ctx.restore();
  ctx.restore();

  processAndDrawLabels(ctx, labelRequests, camX, camY, scale, W, H);

  // ==========================================
  // SCREEN-SPACE HUD & PANELS
  // ==========================================

  // 1. Top-Left Title Plate
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(20, 20, 360, 52, 12);
  ctx.fill();
  ctx.stroke();

  ctx.font = 'bold 14px sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('⚡ SKYWARD ISLES (288 QUESTS)', 32, 24);

  ctx.font = 'bold 10px sans-serif';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('12 ISLANDS - 24 TOWERS - 288 BRIDGES - 72 RELICS - 12 GUARDIANS', 32, 44);
  ctx.restore();

  // Top-Right Counters
  ctx.save();
  const cTowers = towersLit(state);
  const cIslands = islandsRaised(state);
  const cBridges = bridgesOpen(state);
  const cQuests = Math.min(288, state.questIndex);
  const cCoins = state.coins;

  const hudText = `🗼 ${cTowers}/24   🏝️ ${cIslands}/12   🌉 ${cBridges}/288   📜 Quests ${cQuests}/288   🪙 ${cCoins}`;
  ctx.font = 'bold 12px sans-serif';
  const hudW = ctx.measureText(hudText).width + 32;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(W - hudW - 20, 20, hudW, 38, 19);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#38bdf8';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(hudText, W - 36, 39);
  ctx.restore();

  // SYSTEMS STRIP SLIMMER (height at most 44px) so world stays visible; labels not overlapping hero moment.
  ctx.save();
  const stripW = W - 40;
  const stripH = 40;
  const stripX = 20;
  const stripY = H - 240;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(stripX, stripY, stripW, stripH, 10);
  ctx.fill();
  ctx.stroke();

  const panelW = stripW / 4;
  const panelsData = [
    { icon: '🚩', label: 'FACTIONS', val: '6 Banners', color: '#38bdf8' },
    { icon: '💨', label: 'WIND ROUTES', val: '24 Arcs', color: '#facc15' },
    { icon: '⚒️', label: 'CRAFTING', val: '36 Recipes', color: '#f43f5e' },
    { icon: '💎', label: 'RELICS / BOSSES', val: '72 / 12', color: '#a855f7' }
  ];

  for (let pi = 0; pi < 4; pi++) {
    const pData = panelsData[pi];
    const px = stripX + pi * panelW;

    if (pi > 0) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px, stripY + 6);
      ctx.lineTo(px, stripY + stripH - 6);
      ctx.stroke();
    }

    ctx.font = '15px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(pData.icon, px + 14, stripY + stripH / 2);

    ctx.font = 'bold 10px sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(pData.label, px + 40, stripY + 12);

    ctx.font = 'bold 13px sans-serif';
    ctx.fillStyle = pData.color;
    ctx.fillText(pData.val, px + 40, stripY + 27);
  }
  ctx.restore();

  // 2. Quest Tracker Panel (Bottom-Left)
  ctx.save();
  const activeQ = currentQuest(state);
  const qCardW = 340;
  const qCardH = 145;
  const qX = 20;
  const qY = H - qCardH - 20;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(qX, qY, qCardW, qCardH, 12);
  ctx.fill();
  ctx.stroke();

  const kindObj = activeQ ? QUEST_KINDS.find(k => k.key === activeQ.kind) : null;
  const kindIcon = kindObj ? kindObj.icon : '👑';
  const chapterNum = activeQ ? activeQ.chapter : 12;

  ctx.font = 'bold 11px sans-serif';
  ctx.fillStyle = '#facc15';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(`CHAPTER ${chapterNum} • ${kindIcon} ${activeQ ? kindObj?.label : 'COMPLETE'}`, qX + 12, qY + 10);

  if (activeQ) {
    ctx.font = 'bold 13px sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(activeQ.title, qX + 12, qY + 28);

    ctx.font = '11px sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(activeQ.desc, qX + 12, qY + 48);

    const qNum = Math.min(288, state.questIndex + 1);
    ctx.font = 'bold 11px sans-serif';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`Progress: Quest ${qNum} of 288`, qX + 12, qY + 68);

    const n1 = QUESTS[state.questIndex + 1];
    const nextStr = `Next: ${n1 ? n1.title : 'None'}`;
    ctx.font = '10px sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(nextStr.substring(0, 52), qX + 12, qY + 88);

    ctx.font = 'bold 11px sans-serif';
    ctx.fillStyle = '#fde047';
    ctx.fillText(`Reward: 🎁 ${activeQ.reward} | 🪙 +${activeQ.coins} Coins`, qX + 12, qY + 110);
  } else {
    ctx.font = '13px sans-serif';
    ctx.fillStyle = '#22c55e';
    ctx.fillText('All Quests Completed! 288/288', qX + 12, qY + 50);
    ctx.font = '11px sans-serif';
    ctx.fillStyle = '#fde047';
    ctx.fillText('Final Crown Unlocked • Explore Freely', qX + 12, qY + 75);
  }
  ctx.restore();

  // 3. Minimap (Bottom-Right)
  ctx.save();
  const mapW = 260;
  const mapH = 180;
  const mapX = W - mapW - 20;
  const mapY = H - mapH - 20;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(mapX, mapY, mapW, mapH, 12);
  ctx.fill();
  ctx.stroke();

  const mScaleX = (mapW - 24) / WORLD.w;
  const mScaleY = (mapH - 24) / WORLD.h;
  const mOffX = mapX + 12;
  const mOffY = mapY + 12;

  if (activeQ) {
    const tIsl = ISLANDS[activeQ.island];
    const pmx = mOffX + state.player.x * mScaleX;
    const pmy = mOffY + state.player.y * mScaleY;
    const qmx = mOffX + tIsl.x * mScaleX;
    const qmy = mOffY + tIsl.y * mScaleY;

    ctx.strokeStyle = 'rgba(250, 204, 21, 0.7)';
    ctx.lineWidth = 2;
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
    const mr = Math.max(3, isl.r * mScaleX * 0.5);
    const isRaised = state.targetLift[i] > 0 || (state.lift && state.lift[i] > 0.05);

    ctx.fillStyle = biome.top;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();

    if (isRaised) {
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(mx, my, mr + 2.5, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (activeQ && activeQ.island === i) {
      ctx.fillStyle = '#facc15';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('⭐', mx, my - mr - 6);
    }
  }

  const pmx = mOffX + state.player.x * mScaleX;
  const pmy = mOffY + state.player.y * mScaleY;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(pmx, pmy, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.font = 'bold 10px sans-serif';
  ctx.fillStyle = '#38bdf8';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillText('N ▲', mapX + mapW - 8, mapY + 6);

  ctx.restore();

  // Bottom Controls Hint
  ctx.save();
  const hintText = '[WASD/Arrows] Move | [E/Space] Ignite Tower | [1-4] Vehicle | [R] Action';
  ctx.font = '11px sans-serif';
  const hintW = ctx.measureText(hintText).width + 24;
  const hintX = (W - hintW) / 2;
  const hintY = H - 24;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(hintX, hintY, hintW, 20, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(hintText, W / 2, hintY + 10);
  ctx.restore();

  // Banner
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
    const bW = tMetrics.width + 36;
    const bX = (W - bW) / 2;
    const bY = 70;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bX, bY, bW, 32, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#facc15';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(bText, W / 2, bY + 16);
    ctx.restore();
  }
}
