// Proximity checks: what the ship is close enough to touch — a planet to
// survey, a site to work, or the station to dock.
import { CONFIG } from './config.js';

export function nearestInteractable(state) {
  const ship = state.ship;
  const stationDist = Math.hypot(CONFIG.station.x - ship.x, CONFIG.station.y - ship.y);
  if (stationDist < CONFIG.dockRange) return { type: 'station', label: 'Meridian Station', dist: stationDist };
  for (const planet of state.sector.planets) {
    const d = Math.hypot(planet.x - ship.x, planet.y - ship.y) - planet.radius;
    if (d < CONFIG.interactRange) {
      return { type: 'planet', target: planet, label: planet.name, dist: d };
    }
  }
  for (const site of state.sector.sites) {
    if (!site.revealed || site.done) continue;
    const d = Math.hypot(site.x - ship.x, site.y - ship.y);
    if (d < CONFIG.interactRange) {
      return { type: 'site', target: site, label: site.label, dist: d };
    }
  }
  return null;
}

export function inOrbitOf(state, planet) {
  const d = Math.hypot(planet.x - state.ship.x, planet.y - state.ship.y);
  return d < planet.radius + CONFIG.interactRange;
}
