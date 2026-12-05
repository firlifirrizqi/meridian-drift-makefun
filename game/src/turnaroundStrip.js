// Turnaround strip: after every survey landing, a short strip says what
// the landing earned and what the next stop costs — landing grade, refuel
// price, repair price, and the next contract in line. It shows for a few
// seconds in the sector, and the same numbers live on the debrief.
import { refuelCost, repairCost } from './tradeStation.js';

export function makeTurnaround(state, landing) {
  const next = state.contracts.active[0];
  return {
    planet: landing ? landing.planet : '',
    grade: landing ? landing.grade : '—',
    refuel: refuelCost(state),
    repair: repairCost(state),
    credits: state.credits,
    next: next ? next.name + ' +' + next.rewardCredits + ' cr' : 'Chart the next beacon',
    t: 0,
  };
}

// A turnaround lives 9 seconds on screen, then clears itself.
export function updateTurnaround(state, dt) {
  if (!state.turnaround) return;
  state.turnaround.t += dt;
  if (state.turnaround.t > 9) state.turnaround = null;
}

export function drawTurnaroundStrip(ctx, state) {
  const turn = state.turnaround;
  if (!turn || state.screen !== 'sector') return;
  const x = 200;
  const y = 596;
  const w = 880;
  const h = 46;
  ctx.fillStyle = 'rgba(6, 18, 34, 0.88)';
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('TURNAROUND — ' + turn.planet.toUpperCase() + ' · landing grade ' + turn.grade, x + 14, y + 19);
  ctx.fillStyle = '#d9f7ef';
  ctx.font = '12px monospace';
  ctx.fillText(
    'Refuel ' + turn.refuel + ' cr  ·  Repair ' + turn.repair + ' cr  ·  Credits ' + turn.credits
    + '  ·  Next: ' + turn.next,
    x + 14, y + 37,
  );
}
