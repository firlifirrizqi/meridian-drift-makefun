// Newtonian flight: thrust accelerates, velocity persists, a light drag
// keeps the skiff controllable. No rails — drift is the feel of the game.
import { CONFIG } from './config.js';

export function integrateShip(ship, dt) {
  ship.x += ship.vx * dt;
  ship.y += ship.vy * dt;
  ship.x = Math.max(60, Math.min(CONFIG.worldW - 60, ship.x));
  ship.y = Math.max(60, Math.min(CONFIG.worldH - 60, ship.y));
  const speed = Math.hypot(ship.vx, ship.vy);
  if (speed > CONFIG.maxSpeed) {
    ship.vx = (ship.vx / speed) * CONFIG.maxSpeed;
    ship.vy = (ship.vy / speed) * CONFIG.maxSpeed;
  }
}

export function applyDamping(ship, dt) {
  const factor = Math.max(0, 1 - CONFIG.damping * dt);
  ship.vx *= factor;
  ship.vy *= factor;
}

export function faceVelocity(ship) {
  const speed = Math.hypot(ship.vx, ship.vy);
  if (speed > 24) ship.angle = Math.atan2(ship.vy, ship.vx);
}

export function shipSpeed(ship) {
  return Math.hypot(ship.vx, ship.vy);
}
