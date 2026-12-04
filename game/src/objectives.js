// Objectives: the current goal, always on screen under the HUD, so the
// pilot never wonders what to do next.
import { beaconsRemaining, chartComplete } from './chartProgress.js';

export function currentObjective(state) {
  if (state.won) return 'Chart complete — enjoy the debrief.';
  if (chartComplete(state)) return 'RETURN TO MERIDIAN STATION — dock (E) to finish the chart.';
  const left = beaconsRemaining(state);
  if (state.contracts.active.length > 0) {
    return 'Chart ' + left + ' more beacon' + (left > 1 ? 's' : '') + ' · Contract: ' + state.contracts.active[0].name;
  }
  return 'Survey ' + left + ' more beacon world' + (left > 1 ? 's' : '') + ' — fly close, press E.';
}

export function drawObjective(ctx, state) {
  ctx.fillStyle = 'rgba(6, 18, 34, 0.82)';
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.35)';
  ctx.beginPath();
  ctx.roundRect(16, 76, 560, 30, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('▸ ' + currentObjective(state), 28, 95);
}
