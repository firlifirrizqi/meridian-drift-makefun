// Supplies: the crew eats one unit per Sol. Run dry and the hull strains;
// restock at the station or the long routes get shorter.
import { CONFIG } from './config.js';

export function suppliesPercent(state) {
  return Math.round((state.supplies / CONFIG.suppliesMax) * 100);
}

export function suppliesLow(state) {
  return state.supplies <= 5;
}

export function daysOfSupplies(state) {
  return state.supplies;
}
