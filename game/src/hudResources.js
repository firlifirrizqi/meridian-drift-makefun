// HUD resources: the three resource bars (fuel, hull, supplies) plus the
// numbers row. One file owns the bars so the HUD file stays about layout.
import { CONFIG } from './config.js';
import { bingoFuel } from './fuelPlanner.js';

export function drawResource(ctx, x, y, label, value, frac, colour) {
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '11px monospace';
  ctx.fillText(label, x, y - 6);
  ctx.fillStyle = '#d9f7ef';
  ctx.font = 'bold 15px monospace';
  ctx.fillText(value, x, y + 12);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.fillRect(x, y + 18, 130, 6);
  ctx.fillStyle = colour;
  ctx.fillRect(x, y + 18, 130 * Math.max(0, Math.min(1, frac)), 6);
}

export function drawResourceBars(ctx, state) {
  drawResource(ctx, 30, 30, 'FUEL', Math.round(state.fuel) + ' / ' + state.fuelMax, state.fuel / state.fuelMax, bingoFuel(state) ? '#fb7185' : '#5eead4');
  drawResource(ctx, 210, 30, 'HULL', Math.round(state.hull) + '%', state.hull / state.hullMax, state.hull < 30 ? '#fb7185' : '#5eead4');
  drawResource(ctx, 360, 30, 'SUPPLIES', state.supplies + 'd', state.supplies / CONFIG.suppliesMax, state.supplies <= 5 ? '#fb7185' : '#5eead4');
}
