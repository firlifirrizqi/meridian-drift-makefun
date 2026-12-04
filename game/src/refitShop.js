// Refit shop: buy at the station, install at once. A refit is a route
// decision made with credits instead of fuel.
import { REFITS, ownedRefit } from './refits.js';
import { addLog, addToast } from './state.js';

export function buyRefit(state, id) {
  const refit = REFITS.find((r) => r.id === id);
  if (!refit) return false;
  if (ownedRefit(state, id)) return false;
  if (state.credits < refit.cost) {
    addToast(state, 'Not enough credits for ' + refit.name + '.');
    return false;
  }
  state.credits -= refit.cost;
  state.refits.owned.push(id);
  refit.apply(state);
  addLog(state, 'REFIT installed: ' + refit.name + ' (-' + refit.cost + ' credits).');
  addToast(state, 'Refit installed: ' + refit.name, refit.desc);
  return true;
}

export function availableRefits(state) {
  return REFITS.filter((r) => !ownedRefit(state, r.id));
}
