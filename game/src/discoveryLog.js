// Discovery log: the running record of everything found, newest first,
// with the Sol it happened on. It is one of the four things the screenshots
// must show, so it never scrolls away from the HUD — and every row is
// measured before it is drawn, so a long entry wraps instead of running
// past the panel edge or colliding with the next row. Entries that cannot
// fit whole are left out, never half-drawn.
import { wrapLines } from './textWrap.js';

export const LOG_PANEL = { x: 984, y: 96, w: 280, h: 260 };

export function drawDiscoveryLog(ctx, state) {
  const { x, y, w, h } = LOG_PANEL;
  ctx.fillStyle = 'rgba(6, 18, 34, 0.82)';
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('◈ DISCOVERY LOG', x + 12, y + 20);
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '11px monospace';
  ctx.fillText(state.discovered.length + ' / 24 discoveries', x + 12, y + 36);
  ctx.font = '11px monospace';
  let yy = y + 56;
  const bottom = y + h - 8;
  for (const entry of state.log) {
    const lines = wrapLines(ctx, entry.text, w - 24);
    const rowH = 13 + lines.length * 12 + 8;
    if (yy + rowH > bottom) break;
    ctx.fillStyle = '#7fa8a0';
    ctx.fillText('SOL ' + String(entry.sol).padStart(2, '0'), x + 12, yy);
    ctx.fillStyle = '#d9f7ef';
    let ly = yy + 13;
    for (const line of lines) {
      ctx.fillText(line, x + 12, ly);
      ly += 12;
    }
    yy += rowH;
  }
}

export function logEntryCount(state) {
  return state.log.length;
}
