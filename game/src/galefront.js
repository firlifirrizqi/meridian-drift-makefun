// The Galefront: a storm wall that eats the sector from the left, one step
// per Sol. It is the clock you can see — every route is raced against it.
import { CONFIG } from './config.js';

export function drawGalefront(ctx, state, cam, time) {
  const gx = state.gale.x - cam.x + 640;
  if (gx < -420 || gx > 1300) return;
  const grad = ctx.createLinearGradient(gx - 360, 0, gx + 40, 0);
  grad.addColorStop(0, 'rgba(190, 24, 93, 0)');
  grad.addColorStop(0.75, 'rgba(190, 24, 93, 0.22)');
  grad.addColorStop(1, 'rgba(190, 24, 93, 0.55)');
  ctx.fillStyle = grad;
  ctx.fillRect(gx - 360, 0, 400, 720);
  ctx.strokeStyle = 'rgba(251, 113, 133, 0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let y = 0; y <= 720; y += 24) {
    const wobble = Math.sin(y * 0.02 + time * 1.8) * 14;
    const x = gx + wobble;
    if (y === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  if (gx > -40 && gx < 1240) {
    ctx.fillStyle = '#fb7185';
    ctx.font = 'bold 13px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('⚠ GALEFRONT — ' + Math.max(0, Math.round(CONFIG.station.x - state.gale.x)) + ' km to station', Math.max(gx + 16, 8), 26);
  }
}

export function galeDistanceToStation(state) {
  return Math.max(0, Math.round(CONFIG.station.x - state.gale.x));
}
