// Icing model: flying through storm weather coats the hull in ice. Icing
// builds inside a storm cell, the Galefront or Senja's storm bands, and
// melts off in clear space. At 100% the ice cracks a hull panel — the
// storm writes the repair bill. The HUD shows the level, the ship shows
// the frost.
import { cellAt } from './stormCells.js';
import { applyHullDamage } from './damageModel.js';

export function inIcingWeather(state) {
  if (cellAt(state.sector, state.ship.x, state.ship.y)) return true;
  if (state.ship.x < state.gale.x + 30) return true;
  const senja = state.sector.planets[1];
  if (senja && Math.hypot(senja.x - state.ship.x, senja.y - state.ship.y) < senja.radius + 60) return true;
  return false;
}

export function updateIcing(state, dt) {
  if (inIcingWeather(state)) {
    state.icing = Math.min(100, state.icing + 9 * dt);
  } else {
    state.icing = Math.max(0, state.icing - 14 * dt);
  }
  state.icingPeak = Math.max(state.icingPeak || 0, Math.round(state.icing));
  if (state.icing >= 100) {
    state.icing = 55;
    applyHullDamage(state, 4, 'Hull icing cracked a panel');
  }
}

export function icingLabel(icing) {
  if (icing >= 75) return 'ICED';
  if (icing >= 40) return 'ICING';
  if (icing >= 15) return 'FROST';
  return 'CLEAR';
}

export function icingColour(icing) {
  if (icing >= 75) return '#fb7185';
  if (icing >= 40) return '#fbbf24';
  if (icing >= 15) return '#7dd3fc';
  return '#5eead4';
}

// Pale frost crust over the ship silhouette, stronger as icing builds.
export function drawHullFrost(ctx, sx, sy, icing) {
  if (icing < 15) return;
  const alpha = 0.25 + 0.55 * (icing / 100);
  ctx.save();
  ctx.strokeStyle = 'rgba(186, 230, 253, ' + alpha + ')';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sx, sy, 17, -0.6, 1.2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(sx, sy, 20, 2.2, 3.6);
  ctx.stroke();
  ctx.fillStyle = 'rgba(224, 242, 254, ' + (alpha * 0.8) + ')';
  ctx.beginPath();
  ctx.arc(sx - 8, sy - 8, 2.5, 0, Math.PI * 2);
  ctx.arc(sx + 9, sy + 6, 2, 0, Math.PI * 2);
  ctx.arc(sx + 2, sy - 12, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
