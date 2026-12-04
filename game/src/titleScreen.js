// Title screen: the name, the premise, the controls and the best chart so
// far. One frame that says what the game is before a single key is pressed.
import { loadBest } from './save.js';

export function drawTitle(ctx, state, time) {
  ctx.fillStyle = '#04060f';
  ctx.fillRect(0, 0, 1280, 720);
  drawTitleStars(ctx, state, time);
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 15px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('MERIDIAN SURVEY  ·  SECTOR 7  ·  THE VEILED REACH', 640, 150);
  ctx.fillStyle = '#e0f2fe';
  ctx.font = 'bold 64px monospace';
  ctx.fillText('MERIDIAN DRIFT', 640, 230);
  ctx.fillStyle = '#fbbf24';
  ctx.font = '22px monospace';
  ctx.fillText('Chart the Veiled Reach', 640, 268);
  ctx.fillStyle = '#d9f7ef';
  ctx.font = '16px monospace';
  const lines = [
    'You are the last survey pilot of Meridian Survey. Chart 7 beacon worlds',
    'before the Galefront closes the sector for a decade. Fuel is a decision.',
    'Every discovery changes the next move. Come home with the chart.',
  ];
  lines.forEach((line, i) => ctx.fillText(line, 640, 320 + i * 26));
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '14px monospace';
  const controls = [
    'WASD / Arrows — thrust      Click — set waypoint / autopilot',
    'SPACE — scan      E — survey / interact / dock      Q — deploy rover',
    'B — distress beacon (400 data)      P — pause      M — mute',
  ];
  controls.forEach((line, i) => ctx.fillText(line, 640, 440 + i * 24));
  const best = loadBest();
  if (best) {
    ctx.fillStyle = '#5eead4';
    ctx.font = '14px monospace';
    ctx.fillText('BEST CHART: ' + best.chart + '%  ·  ' + best.discoveries + ' discoveries  ·  Grade ' + best.grade, 640, 540);
  }
  ctx.fillStyle = '#e0f2fe';
  ctx.font = 'bold 18px monospace';
  const blink = 0.6 + 0.4 * Math.sin(time * 3);
  ctx.globalAlpha = blink;
  ctx.fillText('— PRESS ENTER TO FLY —', 640, 600);
  ctx.globalAlpha = 1;
}

function drawTitleStars(ctx, state, time) {
  for (const star of state.sector.stars.slice(0, 220)) {
    ctx.globalAlpha = 0.4 + 0.4 * Math.abs(Math.sin(time * 0.7 + star.tw));
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc((star.x * 0.3) % 1280, (star.y * 0.3) % 720, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(1020, 130, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(1020, 130, 62, 16, -0.3, 0, Math.PI * 2);
  ctx.stroke();
}
