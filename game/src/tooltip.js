// Hover tooltip: what the mouse is over — a planet's hazard, a site's
// kind, the station's services — so the map teaches itself.
import { CONFIG } from './config.js';

export function hoverTarget(state, cam) {
  const wx = state.mouse.x + cam.x - 640;
  const wy = state.mouse.y + cam.y - 360;
  for (const planet of state.sector.planets) {
    const d = Math.hypot(planet.x - wx, planet.y - wy);
    if (d < planet.radius + 10) return { title: planet.name, lines: [planet.hazardText, planet.surveyed ? 'Surveyed ✓' : 'Beacon — fly close, press E'] };
  }
  for (const site of state.sector.sites) {
    if (!site.revealed) continue;
    const d = Math.hypot(site.x - wx, site.y - wy);
    if (d < 26) return { title: site.label, lines: [site.kind + (site.done ? ' — worked ✓' : ' — press E nearby')] };
  }
  const sd = Math.hypot(CONFIG.station.x - wx, CONFIG.station.y - wy);
  if (sd < 70) return { title: 'Meridian Station', lines: ['Refuel · Repair · Supplies · Contracts · Refits'] };
  return null;
}

export function drawTooltip(ctx, state, target) {
  if (!target) return;
  const x = Math.min(state.mouse.x + 14, 1000);
  const y = Math.min(state.mouse.y + 14, 600);
  ctx.fillStyle = 'rgba(6, 18, 34, 0.92)';
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.5)';
  ctx.beginPath();
  ctx.roundRect(x, y, 260, 24 + target.lines.length * 18, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(target.title, x + 10, y + 17);
  ctx.fillStyle = '#d9f7ef';
  ctx.font = '11px monospace';
  target.lines.forEach((line, i) => ctx.fillText(line, x + 10, y + 36 + i * 18));
}
