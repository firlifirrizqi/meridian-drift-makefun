// The Sol clock: one Sol is a fixed number of real seconds. The Galefront
// and supplies both tick off Sols, so time is the pressure on every route.
import { CONFIG } from './config.js';

export function createClock() {
  return { sol: 14, solTime: 0, totalSols: 0 };
}

export function advanceClock(clock, dt, state) {
  clock.solTime += dt;
  while (clock.solTime >= CONFIG.solSeconds) {
    clock.solTime -= CONFIG.solSeconds;
    clock.sol += 1;
    clock.totalSols += 1;
    onNewSol(state);
  }
}

export function onNewSol(state) {
  state.supplies = Math.max(0, state.supplies - CONFIG.suppliesPerSol);
  state.gale.x += CONFIG.galeSpeedPerSol;
  if (state.supplies <= 0 && state.hull > 0) {
    state.hull = Math.max(1, state.hull - 2);
    state.log.unshift({ sol: state.clock.sol, text: 'SUPPLIES EMPTY — crew on half rations, hull strain -2%' });
  }
  if (state.gale.x >= CONFIG.station.x - 40 && !state.won) {
    state.loseReason = 'The Galefront swallowed Meridian Station before the chart was complete.';
    state.screen = 'gameover';
  }
}

export function solLabel(clock) {
  return 'SOL ' + String(clock.sol).padStart(2, '0');
}
