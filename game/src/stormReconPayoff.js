// Storm recon payoff: scanning from inside a storm window pays. A scan
// fired while the ship is in storm weather banks +160 survey data, logs
// the 'storm-eye' discovery and counts toward the Storm Recon contract —
// so the storm is a paying risk, not just a hazard to avoid.
import { addDiscovery, addLog, addToast, showBanner } from './state.js';
import { inStormNow } from './stormWarning.js';

export function payStormRecon(state) {
  if (!inStormNow(state)) return false;
  state.stats.stormScans += 1;
  state.data += 160;
  addDiscovery(state, 'storm-eye', 'STORM — Senja window mapped. Recon data banked.');
  addLog(state, 'STORM RECON — window mapped from inside the bands: +160 data.');
  addToast(state, 'Storm window mapped', '+160 survey data');
  if (state.stats.stormScans === 1) {
    showBanner(state, 'STORM WINDOW MAPPED', 'Recon pays — Storm Recon contract is in reach.');
  }
  return true;
}
