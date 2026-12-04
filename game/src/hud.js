// HUD: every resource as a number, always on screen — fuel, hull,
// supplies, survey data, credits and chart percent — plus the fuel
// planner's verdict on the current route.
import { CONFIG } from './config.js';
import { solLabel } from './timeSystem.js';
import { fuelPercent, waypointPlan, bingoFuel } from './fuelPlanner.js';
import { drawObjective } from './objectives.js';

export function drawHud(ctx, state) {
  ctx.fillStyle = 'rgba(6, 18, 34, 0.82)';
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.35)';
  ctx.beginPath();
  ctx.roundRect(16, 12, 960, 52, 8);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'left';
  drawResource(ctx, 30, 30, 'FUEL', Math.round(state.fuel) + ' / ' + state.fuelMax, state.fuel / state.fuelMax, bingoFuel(state) ? '#fb7185' : '#5eead4');
  drawResource(ctx, 210, 30, 'HULL', Math.round(state.hull) + '%', state.hull / state.hullMax, state.hull < 30 ? '#fb7185' : '#5eead4');
  drawResource(ctx, 360, 30, 'SUPPLIES', state.supplies + 'd', state.supplies / CONFIG.suppliesMax, state.supplies <= 5 ? '#fb7185' : '#5eead4');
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
  drawInteractPrompt(ctx, state);
  void fuelPercent;
}

function drawResource(ctx, x, y, label, value, frac, colour) {
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '11px monospace';
  ctx.fillText(label, x, y - 6);
  ctx.fillStyle = '#d9f7ef';
  ctx.font = 'bold 15px monospace';
  ctx.fillText(value, x, y + 12);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.fillRect(x, y + 18, 130, 6);
  ctx.fillStyle = colour;
  ctx.fillRect(x, y + 18, 130 * Math.max(0, Math.min(1, frac)), 6);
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
