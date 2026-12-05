// Storm cells: the Galefront is the wall, but the weather inside the
// sector is cells — violet storm cells that drift across the map, push the
// ship with their wind and ice the hull. A cell you can see is a decision:
// fly around it, or fly through it for the recon pay.
import { CONFIG } from './config.js';
import { range, rangeInt } from './random.js';

// Four cells, seeded with the sector so every run with the same seed gets
// the same weather. Each cell drifts slowly sunward (+x) with a little
// vertical wander, and wraps around the far edge of the world.
export function createStormCells(rng) {
  const cells = [];
  for (let i = 0; i < 4; i++) {
    cells.push({
      id: 'storm-' + (i + 1),
      x: range(rng, 700, CONFIG.worldW - 700),
      y: range(rng, 500, CONFIG.worldH - 500),
      r: range(rng, 110, 175),
      vx: range(rng, 5, 13),
      vy: range(rng, -4, 4),
      seed: rangeInt(rng, 1, 9999),
      strength: range(rng, 0.7, 1),
    });
  }
  return cells;
}

export function updateStormCells(sector, dt) {
  for (const cell of sector.stormCells) {
    cell.x += cell.vx * dt;
    cell.y += cell.vy * dt + Math.sin(cell.seed + cell.x * 0.002) * 2 * dt;
    if (cell.x - cell.r > CONFIG.worldW) cell.x = -cell.r;
    if (cell.x + cell.r < 0) cell.x = CONFIG.worldW + cell.r;
    cell.y = Math.max(120, Math.min(CONFIG.worldH - 120, cell.y));
  }
}

// The cell whose weather covers a world point, or null in clear space.
export function cellAt(sector, x, y) {
  for (const cell of sector.stormCells) {
    if (Math.hypot(cell.x - x, cell.y - y) < cell.r) return cell;
  }
  return null;
}

// True when a world point is inside any storm cell's wind halo (1.6 radii).
export function cellNear(sector, x, y, halo) {
  const reach = halo || 1.6;
  for (const cell of sector.stormCells) {
    const d = Math.hypot(cell.x - x, cell.y - y);
    if (d < cell.r * reach) return { cell, dist: Math.round(d) };
  }
  return null;
}

// A storm cell on screen: a violet wash, a rotating swirl and a label, so
// the weather reads as a place on the map, not as empty space. The label
// is skipped while the discovery banner covers that spot — a half-hidden
// label is worse than none.
export function drawStormCells(ctx, state, cam, time) {
  const sector = state.sector;
  const banner = state.banner;
  for (const cell of sector.stormCells) {
    const sx = cell.x - cam.x + 640;
    const sy = cell.y - cam.y + 360;
    const r = cell.r;
    if (sx < -r || sx > 1280 + r || sy < -r || sy > 720 + r) continue;
    const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
    grad.addColorStop(0, 'rgba(124, 58, 237, 0.30)');
    grad.addColorStop(0.7, 'rgba(124, 58, 237, 0.14)');
    grad.addColorStop(1, 'rgba(124, 58, 237, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.strokeStyle = 'rgba(221, 214, 254, 0.55)';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 3; i++) {
      const a0 = time * 0.7 + cell.seed + i * 2.1;
      ctx.beginPath();
      ctx.arc(sx, sy, r * (0.35 + i * 0.22), a0, a0 + 2.0);
      ctx.stroke();
    }
    ctx.restore();
    const labelY = sy - r - 8;
    const underBanner = banner && sx > 340 && sx < 940 && labelY > 150 && labelY < 234;
    if (underBanner) continue;
    ctx.fillStyle = 'rgba(221, 214, 254, 0.9)';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('◉ STORM CELL', sx, labelY);
  }
}
