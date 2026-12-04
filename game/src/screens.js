// Screen flow: title → sector → station / surface → debrief / gameover,
// and back to title on restart. One file owns every transition.
import { createState } from './state.js';
import { dealBoard } from './contracts/contractBoard.js';
import { saveBest } from './save.js';

export function startGame(state) {
  state.screen = 'sector';
  dealBoard(state);
}

export function restartGame(game) {
  const fresh = createState(game.state.seed);
  game.state = fresh;
  game.state.screen = 'sector';
  dealBoard(fresh);
}

export function openStation(state) {
  state.screen = 'station';
  state.stationOpen = true;
  if (!state.contracts.board.length) dealBoard(state);
}

export function closeStation(state) {
  state.screen = 'sector';
  state.stationOpen = false;
}

export function endRun(state) {
  saveBest(state);
}
