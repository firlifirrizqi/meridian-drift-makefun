// Anomalies: strange signals that answer a scan. Studying one costs a
// little fuel and pays survey data — and sometimes opens a shortcut.
import { addDiscovery, addLog, addToast } from './state.js';

export function studyAnomaly(state, site) {
  if (site.done) return;
  site.done = true;
  state.data += 180;
  state.fuel = Math.max(0, state.fuel - 20);
  addDiscovery(state, 'kala-signal', 'ANOMALY — The Kala Signal: a repeating prime-number pulse.');
  addLog(state, 'Anomaly studied: +180 survey data. The pattern hides a route.');
  addToast(state, 'Anomaly studied', '+180 survey data');
  state.chart = Math.min(100, state.chart + 2);
}

export function anomalyNear(state) {
  for (const site of state.sector.sites) {
    if (site.kind !== 'anomaly' || !site.revealed || site.done) continue;
    const d = Math.hypot(site.x - state.ship.x, site.y - state.ship.y);
    if (d < 190) return site;
  }
  return null;
}
