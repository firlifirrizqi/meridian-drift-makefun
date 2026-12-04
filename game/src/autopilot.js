// Autopilot: steers the skiff at its waypoint, braking as it closes in,
// and burns fuel at cruise rate. A route is a decision, not a teleport.
import { CONFIG } from './config.js';
import { waypointReached } from './waypoint.js';

export function updateAutopilot(state, dt) {
  const wp = state.waypoint;
  if (!wp) return;
  if (waypointReached(state)) {
    state.waypoint = null;
    state.ship.thrusting = false;
    return;
  }
  if (state.fuel <= 0) {
    state.ship.thrusting = false;
    return;
  }
  const ship = state.ship;
  const dx = wp.x - ship.x;
  const dy = wp.y - ship.y;
  const dist = Math.hypot(dx, dy);
  const desired = Math.min(CONFIG.maxSpeed * 0.8, dist * 0.9);
  const tx = (dx / dist) * desired;
  const ty = (dy / dist) * desired;
  const steer = 2.2;
  ship.vx += (tx - ship.vx) * steer * dt;
  ship.vy += (ty - ship.vy) * steer * dt;
  ship.thrusting = true;
  const burn = CONFIG.fuelBurnCruise * dt;
  state.fuel = Math.max(0, state.fuel - burn);
  state.stats.fuelUsed += burn;
}
