// Storm front: the visible edge of the Galefront. The wash is drawn by
// galefront.js; this file owns the wavy front line itself and the tag that
// says how far the wall is behind the ship. The line is drawn with the
// world; the tag is drawn late, on top of the planets, pinned to the
// bottom-left corner — v1's tag sat under the HUD bar, and v2's first pass
// hid it behind Arunika.
import { CONFIG } from './config.js';

export function drawStormFront(ctx, state, cam, time) {
  const gx = state.gale.x - cam.x + 640;
  if (gx < -420 || gx > 1300) return;
  ctx.save();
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
  ctx.restore();
}

// Tag pill, drawn after the planets so nothing can cover it. Bottom-left
// corner: clear of the HUD bar, the log panel and the turnaround strip.
export function drawStormFrontTag(ctx, state, cam) {
  const gx = state.gale.x - cam.x + 640;
  if (gx < -420 || gx > 1300) return;
  const label = '⚠ GALEFRONT — ' + galeDistanceToShip(state) + ' km astern';
  ctx.font = 'bold 13px monospace';
  const w = ctx.measureText(label).width + 24;
  const tx = 8;
  const ty = 664;
  ctx.fillStyle = 'rgba(6, 18, 34, 0.85)';
  ctx.strokeStyle = 'rgba(251, 113, 133, 0.6)';
  ctx.beginPath();
  ctx.roundRect(tx, ty, w, 30, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fb7185';
  ctx.textAlign = 'left';
  ctx.fillText(label, tx + 12, ty + 20);
  void CONFIG;
}

export function galeDistanceToShip(state) {
  return Math.max(0, Math.round(state.ship.x - state.gale.x));
}
