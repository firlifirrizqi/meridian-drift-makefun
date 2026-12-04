// Ruin decipher: alien glyphs on the surface and in orbit. Each decipher
// adds chart progress and a piece of a star map older than the station.
import { addDiscovery, addLog, addToast } from './state.js';

export function decipherRuin(state, site) {
  if (site.done) return;
  site.done = true;
  state.data += 220;
  addDiscovery(state, 'ruin-glyphs', 'RUIN — Glyphs that match no known script. Deciphered in part.');
  addLog(state, 'Ruin deciphered at ' + site.label + ': +220 survey data.');
  addToast(state, 'Ruin deciphered', '+220 survey data');
  state.chart = Math.min(100, state.chart + 2);
}

export function ruinNear(state) {
  for (const site of state.sector.sites) {
    if (site.kind !== 'ruin' || !site.revealed || site.done) continue;
    const d = Math.hypot(site.x - state.ship.x, site.y - state.ship.y);
    if (d < 190) return site;
  }
  return null;
}
