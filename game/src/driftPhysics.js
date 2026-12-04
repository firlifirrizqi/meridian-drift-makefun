// Drift physics: the small helpers that keep a drifting ship honest —
// coast distance, stop time, and the slingshot speed check.
import { CONFIG } from './config.js';

export function coastDistance(ship) {
  const speed = Math.hypot(ship.vx, ship.vy);
  return speed / CONFIG.damping;
}

export function timeToStop(ship) {
  const speed = Math.hypot(ship.vx, ship.vy);
  return speed > 1 ? Math.log(speed) / CONFIG.damping : 0;
}

export function driftDirection(ship) {
  return Math.atan2(ship.vy, ship.vx);
}

export function isDrifting(ship) {
  return Math.hypot(ship.vx, ship.vy) > 30;
}
