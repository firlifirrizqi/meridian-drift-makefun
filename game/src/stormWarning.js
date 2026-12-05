// Storm warning: the HUD chip that says, at a glance, whether the ship is
// in weather, near weather, or clear — plus the icing readout. It lives in
// the strip between the top HUD bar and the discovery log, so it never
// covers the view or any other panel.
import { cellAt, cellNear } from './stormCells.js';
import { icingLabel } from './icingModel.js';
import { windAt } from './windPush.js';

export const STORM_CHIP = { x: 984, y: 70, w: 280, h: 24 };

// True while the ship is flying inside storm weather right now.
export function inStormNow(state) {
  if (cellAt(state.sector, state.ship.x, state.ship.y)) return true;
  if (state.ship.x < state.gale.x + 30) return true;
  const senja = state.sector.planets[1];
  return !!senja && Math.hypot(senja.x - state.ship.x, senja.y - state.ship.y) < senja.radius + 60;
}

export function drawStormChip(ctx, state) {
  const { x, y, w, h } = STORM_CHIP;
  const inStorm = inStormNow(state);
  const near = !inStorm ? cellNear(state.sector, state.ship.x, state.ship.y, 2.2) : null;
  const wind = windAt(state, state.ship.x, state.ship.y);
  let text;
  let colour;
  if (inStorm) {
    text = '⚠ STORM — wind ' + wind.speed + ' · icing ' + Math.round(state.icing) + '%';
    colour = '#fb7185';
  } else if (near) {
    text = '◉ STORM CELL ' + near.dist + ' km — wind ' + wind.speed;
    colour = '#fbbf24';
  } else {
    text = '○ CLEAR — icing ' + icingLabel(state.icing) + ' ' + Math.round(state.icing) + '%';
    colour = '#5eead4';
  }
  ctx.fillStyle = 'rgba(6, 18, 34, 0.82)';
  ctx.strokeStyle = inStorm ? 'rgba(251, 113, 133, 0.6)' : 'rgba(94, 234, 212, 0.35)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = colour;
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(text, x + 10, y + 17);
}
