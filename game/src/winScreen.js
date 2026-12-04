// Win screen: the moment the chart hits 100% and the skiff docks home.
// One line of fiction, then the debrief takes over.
import { addLog, showBanner } from './state.js';
import { gradeSurveyRun } from './landingGrader.js';

export function triggerWin(state) {
  if (state.won) return;
  state.won = true;
  state.grade = gradeSurveyRun(state);
  state.screen = 'debrief';
  addLog(state, 'CHART COMPLETE — 7/7 beacons. The Veiled Reach is mapped.');
  showBanner(state, 'CHART COMPLETE', 'Meridian Survey accepts the chart. Grade ' + state.grade + '.');
}
