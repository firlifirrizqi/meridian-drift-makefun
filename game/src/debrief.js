// Debrief: the CHART COMPLETE screen — grade, statistics and the logbook.
// This is the proof the game has an ending, and it is one of the screenshots.
// v2 adds the last-turnaround receipt and the storm statistics.
import { drawLogbook } from './logbook.js';
import { drawDebriefTurnaround } from './debriefTurnaround.js';
import { solLabel } from './timeSystem.js';

export function drawDebrief(ctx, state) {
  ctx.fillStyle = '#04060f';
  ctx.fillRect(0, 0, 1280, 720);
  drawDebriefStars(ctx, state);
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 44px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('CHART COMPLETE', 640, 84);
  ctx.fillStyle = '#d9f7ef';
  ctx.font = '18px monospace';
  ctx.fillText('7 / 7 beacons · ' + state.discovered.length + ' discoveries · ' + solLabel(state.clock), 640, 118);
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 64px monospace';
  ctx.fillText('GRADE ' + (state.grade || 'S'), 360, 240);
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '14px monospace';
  ctx.fillText('SURVEYOR GRADE', 360, 268);
  const rows = [
    ['Fuel used', Math.round(state.stats.fuelUsed) + ' units'],
    ['Distance flown', Math.round(state.stats.distance) + ' km'],
    ['Scans fired', String(state.stats.scans)],
    ['Landings', String(state.stats.landings)],
    ['Contracts done', String(state.stats.contractsDone)],
    ['Rover samples', String(state.stats.samples) + ' / 3'],
    ['Hull remaining', Math.round(state.hull) + '%'],
    ['Credits', String(state.credits)],
    ['Storm windows mapped', String(state.stats.stormScans)],
    ['Peak hull icing', Math.round(state.icingPeak || 0) + '%'],
  ];
  ctx.textAlign = 'left';
  let yy = 300;
  for (const [label, value] of rows) {
    ctx.fillStyle = '#7fa8a0';
    ctx.font = '14px monospace';
    ctx.fillText(label, 130, yy);
    ctx.fillStyle = '#d9f7ef';
    ctx.textAlign = 'right';
    ctx.fillText(value, 560, yy);
    ctx.textAlign = 'left';
    yy += 26;
  }
  drawDebriefTurnaround(ctx, state);
  drawLogbook(ctx, state);
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '13px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('Press R to fly again — the Reach keeps its secrets for the next chart.', 640, 690);
}

function drawDebriefStars(ctx, state) {
  for (const star of state.sector.stars.slice(0, 160)) {
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc((star.x * 0.3) % 1280, (star.y * 0.3) % 720, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
