// Keyboard thrust: WASD or arrows push in screen directions; the ship
// burns fuel for every second of burn, so a long burn is a real choice.
import { CONFIG } from './config.js';

export function applyKeyboardThrust(state, keys, dt) {
  const ship = state.ship;
  let ax = 0, ay = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) ay -= 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) ay += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) ax -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) ax += 1;
  if (ax === 0 && ay === 0) {
    ship.thrusting = false;
    return 0;
  }
  if (state.fuel <= 0) {
    ship.thrusting = false;
    return 0;
  }
  const len = Math.hypot(ax, ay);
  ax /= len; ay /= len;
  ship.vx += ax * CONFIG.thrustAccel * dt;
  ship.vy += ay * CONFIG.thrustAccel * dt;
  ship.thrusting = true;
  const burn = CONFIG.fuelBurnThrust * dt;
  state.fuel = Math.max(0, state.fuel - burn);
  state.stats.fuelUsed += burn;
  return burn;
}
