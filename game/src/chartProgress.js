// Chart progress: the win condition, in percent. Beacons are the big
// steps; every site and discovery nudges it forward.
import { CONFIG } from './config.js';
import { surveyedCount } from './planetCatalog.js';

export function chartFromProgress(state) {
  const beacons = surveyedCount(state.sector.planets) * CONFIG.chartPerBeacon;
  const sites = state.sector.sites.filter((s) => s.done).length * CONFIG.chartPerSite;
  const found = Math.min(23, state.discovered.length);
  return Math.min(100, beacons + sites + found);
}

export function chartComplete(state) {
  return surveyedCount(state.sector.planets) >= CONFIG.beaconCount;
}

export function beaconsRemaining(state) {
  return CONFIG.beaconCount - surveyedCount(state.sector.planets);
}
