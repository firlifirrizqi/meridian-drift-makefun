// Discovery log: the running record of everything found, newest first,
// with the Sol it happened on. It is one of the four things the screenshots
// must show, so it never scrolls away from the HUD.
import { solLabel } from './timeSystem.js';

export function drawDiscoveryLog(ctx, state) {
  const x = 1000, y = 96, w = 264, h = 236;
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
  for (const entry of state.log.slice(0, 4)) {
    ctx.fillStyle = '#7fa8a0';
    ctx.fillText('SOL ' + String(entry.sol).padStart(2, '0'), x + 12, yy);
    ctx.fillStyle = '#d9f7ef';
    wrapLogLine(ctx, entry.text, x + 12, yy + 13, w - 24);
    yy += 42;
  }
}

function wrapLogLine(ctx, text, x, y, maxWidth) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += 12;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}

export function logEntryCount(state) {
  return state.log.length;
}
