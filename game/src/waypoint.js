// Waypoints: a mouse click sets a target; the autopilot burns toward it
// and cuts the engine on arrival. Clicking a planet targets the planet.
import { CONFIG } from './config.js';

export function setWaypoint(state, worldX, worldY) {
  state.waypoint = { x: worldX, y: worldY };
}

export function clearWaypoint(state) {
  state.waypoint = null;
}

export function waypointReached(state) {
  if (!state.waypoint) return false;
  return Math.hypot(state.waypoint.x - state.ship.x, state.waypoint.y - state.ship.y) < 46;
}

export function nearestPlanetAt(state, worldX, worldY) {
  let best = null, bestDist = 130;
  for (const planet of state.sector.planets) {
    const d = Math.hypot(planet.x - worldX, planet.y - worldY);
    if (d < planet.radius + bestDist) { best = planet; bestDist = d; }
  }
  return best;
}

export function stationAt(state, worldX, worldY) {
  const d = Math.hypot(CONFIG.station.x - worldX, CONFIG.station.y - worldY);
  return d < 120;
}
