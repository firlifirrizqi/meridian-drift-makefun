// Wind push: a storm cell is not just a picture — its wind shoves the
// ship. The push is strongest at the cell's edge and falls off with
// distance, always blowing around the cell (tangential) with a little
// outward gust, so a route that clips a cell visibly bends on the map.
import { cellNear } from './stormCells.js';

// Wind vector (world units / s^2) at a world point. Zero in clear space.
export function windAt(state, x, y) {
  const near = cellNear(state.sector, x, y, 1.6);
  if (!near) return { x: 0, y: 0, speed: 0 };
  const { cell, dist } = near;
  const edge = Math.max(0, (cell.r * 1.6 - dist) / (cell.r * 1.6));
  const mag = 26 * edge * cell.strength;
  const dx = (x - cell.x) / Math.max(1, dist);
  const dy = (y - cell.y) / Math.max(1, dist);
  // Tangential swirl (counter-clockwise) plus a small outward gust.
  const tx = -dy;
  const ty = dx;
  return { x: (tx * 0.8 + dx * 0.35) * mag, y: (ty * 0.8 + dy * 0.35) * mag, speed: Math.round(mag) };
}

export function applyWindPush(state, dt) {
  const wind = windAt(state, state.ship.x, state.ship.y);
  if (wind.speed === 0) return;
  state.ship.vx += wind.x * dt;
  state.ship.vy += wind.y * dt;
}

// Wind arrows along the planned route, so the pilot sees the bend before
// burning fuel into it. Drawn over the route line at the two chain nodes.
export function drawWindArrows(ctx, state, cam) {
  const wp = state.waypoint;
  if (!wp) return;
  ctx.save();
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'left';
  for (const f of [0.33, 0.66]) {
    const wx = state.ship.x + (wp.x - state.ship.x) * f;
    const wy = state.ship.y + (wp.y - state.ship.y) * f;
    const wind = windAt(state, wx, wy);
    if (wind.speed < 4) continue;
    const sx = wx - cam.x + 640;
    const sy = wy - cam.y + 360;
    if (sx < 20 || sx > 1260 || sy < 90 || sy > 700) continue;
    const ang = Math.atan2(wind.y, wind.x);
    const len = 14 + Math.min(14, wind.speed * 0.5);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.9)';
    ctx.fillStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx - Math.cos(ang) * len / 2, sy - Math.sin(ang) * len / 2);
    ctx.lineTo(sx + Math.cos(ang) * len / 2, sy + Math.sin(ang) * len / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sx + Math.cos(ang) * len / 2, sy + Math.sin(ang) * len / 2);
    ctx.lineTo(sx + Math.cos(ang + 2.6) * 7, sy + Math.sin(ang + 2.6) * 7);
    ctx.lineTo(sx + Math.cos(ang - 2.6) * 7, sy + Math.sin(ang - 2.6) * 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillText('WIND ' + wind.speed, sx + 12, sy + 4);
  }
  ctx.restore();
}
