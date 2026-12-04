// Derelict salvage: dead ships drift in the Reach. Board one, take what
// the contract pays for, and log what its crew left behind.
import { addDiscovery, addLog, addToast } from './state.js';

export function salvageDerelict(state, site) {
  if (site.done) return;
  site.done = true;
  state.credits += 120;
  state.data += 90;
  addDiscovery(state, 'derelict-log', 'DERELICT — Log of the freighter Sinar: crew left in a hurry.');
  addLog(state, 'Salvaged ' + site.label + ': +120 credits, +90 data.');
  addToast(state, 'Derelict salvaged', '+120 credits · +90 survey data');
  state.chart = Math.min(100, state.chart + 2);
}

export function derelictNear(state) {
  for (const site of state.sector.sites) {
    if (site.kind !== 'derelict' || !site.revealed || site.done) continue;
    const d = Math.hypot(site.x - state.ship.x, site.y - state.ship.y);
    if (d < 190) return site;
  }
  return null;
}
