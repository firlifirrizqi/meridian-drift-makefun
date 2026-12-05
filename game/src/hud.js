// HUD: every resource as a number, always on screen — fuel, hull,
// supplies, survey data, credits and chart percent — plus the fuel
// planner's verdict on the current route, the icing readout and the
// storm chip. Resource bars live in hudResources.js; the storm chip in
// stormWarning.js; the objective line in objectives.js.
import { CONFIG } from './config.js';
import { solLabel } from './timeSystem.js';
import { waypointPlan } from './fuelPlanner.js';
import { drawResourceBars } from './hudResources.js';
import { drawStormChip } from './stormWarning.js';
import { drawObjective } from './objectives.js';
import { icingColour } from './icingModel.js';

export function drawHud(ctx, state) {
  ctx.fillStyle = 'rgba(6, 18, 34, 0.82)';
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.35)';
  ctx.beginPath();
  ctx.roundRect(16, 12, 960, 52, 8);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'left';
  drawResourceBars(ctx, state);
  ctx.fillStyle = '#d9f7ef';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('DATA ' + state.data.toLocaleString(), 520, 32);
  ctx.fillStyle = '#fbbf24';
  ctx.fillText('◈ ' + state.credits + ' CR', 520, 52);
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('CHART ' + state.chart + '%', 660, 32);
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '12px monospace';
  ctx.fillText(solLabel(state.clock) + '  ·  ' + state.sector.planets.filter((p) => p.surveyed).length + '/7 beacons', 660, 52);
  ctx.fillStyle = icingColour(state.icing || 0);
  ctx.font = 'bold 12px monospace';
  ctx.fillText('❄ ICE ' + Math.round(state.icing || 0) + '%', 830, 32);
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '12px monospace';
  ctx.fillText('4 storm cells', 830, 52);
  const plan = waypointPlan(state);
  if (plan) {
    ctx.fillStyle = plan.affordable ? '#5eead4' : '#fb7185';
    ctx.font = '12px monospace';
    ctx.fillText(
      'ROUTE ' + plan.distance + ' km · cost ' + plan.cost + ' fuel · margin ' + plan.margin + (plan.bingo ? ' · BINGO FUEL!' : ''),
      30, 122,
    );
  }
  if (state.screen === 'sector') drawObjective(ctx, state);
  drawStormChip(ctx, state);
  drawInteractPrompt(ctx, state);
  void CONFIG;
}

function drawInteractPrompt(ctx, state) {
  const target = state.interactTarget;
  if (!target || state.screen !== 'sector') return;
  ctx.fillStyle = 'rgba(6, 18, 34, 0.85)';
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
  ctx.beginPath();
  ctx.roundRect(440, 640, 400, 34, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  let text = '[E] ';
  if (target.type === 'station') text += 'Dock at Meridian Station';
  else if (target.type === 'planet') text += target.target.surveyed ? 'Surveyed — [Q] deploy rover' : 'Survey ' + target.label;
  else text += 'Work ' + target.label;
  ctx.fillText(text, 640, 661);
}
