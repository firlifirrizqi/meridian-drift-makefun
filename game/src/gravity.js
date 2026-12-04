// Planet gravity: each world pulls the skiff, gently at range and firmly
// close in. A fast pass bends the course — a slingshot — and saves fuel.
import { CONFIG } from './config.js';

export function applyGravity(state, dt) {
  const ship = state.ship;
  for (const planet of state.sector.planets) {
    const dx = planet.x - ship.x;
    const dy = planet.y - ship.y;
    const dist = Math.hypot(dx, dy);
    const minDist = planet.radius + 40;
    if (dist < minDist || dist > 900) continue;
    const pull = CONFIG.planetGravity / (dist * dist) * 900;
    ship.vx += (dx / dist) * pull * dt;
    ship.vy += (dy / dist) * pull * dt;
  }
}

export function slingshotActive(state) {
  const ship = state.ship;
  for (const planet of state.sector.planets) {
    const dist = Math.hypot(planet.x - ship.x, planet.y - ship.y);
    if (dist < planet.radius + 260 && Math.hypot(ship.vx, ship.vy) > 180) return planet;
  }
  return null;
}
