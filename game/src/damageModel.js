// Damage model: hull loss from storms, the Galefront and hard knocks.
// Damage persists between visits — a hurt ship flies hurt until repaired.
import { addLog } from './state.js';

export function applyHullDamage(state, amount, cause) {
  if (state.hull <= 0) return;
  state.hull = Math.max(0, state.hull - amount);
  if (state.hull <= 0) {
    state.loseReason = cause + ' — KM Cakrawala broke apart in the Reach.';
    state.screen = 'gameover';
    return;
  }
  if (state.hull < 30 && !state.lowHullWarned) {
    state.lowHullWarned = true;
    addLog(state, 'HULL CRITICAL (' + Math.round(state.hull) + '%) — return to Meridian for repair.');
  }
}

export function stormDamage(state, dt) {
  const ship = state.ship;
  for (const planet of state.sector.planets) {
    if (planet.hazard !== 'storm') continue;
    const dist = Math.hypot(planet.x - ship.x, planet.y - ship.y);
    if (dist < planet.radius + 60) {
      applyHullDamage(state, 3 * dt, 'Caught in the storm bands of ' + planet.name);
    }
  }
}

export function galeDamage(state, dt) {
  if (state.ship.x < state.gale.x + 30) {
    applyHullDamage(state, 6 * dt, 'The Galefront tore the hull apart');
  }
}

export function repairHull(state, amount) {
  state.hull = Math.min(state.hullMax, state.hull + amount);
  state.lowHullWarned = false;
}
