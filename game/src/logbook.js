// Logbook: the end-of-run record — every beacon, every discovery, every
// contract — drawn on the debrief screen as proof the game was finished.
// Log lines wrap through the shared wrapper now; v1 cut them mid-word
// with a 48-character slice ('The Veiled Reach i…').
import { wrapLines } from './textWrap.js';

export function drawLogbook(ctx, state) {
  const x = 700, y = 150, w = 500, h = 420;
  ctx.fillStyle = 'rgba(6, 18, 34, 0.85)';
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.35)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('▣ LOGBOOK — ' + state.discovered.length + ' DISCOVERIES', x + 16, y + 28);
  ctx.font = '12px monospace';
  let yy = y + 54;
  for (const planet of state.sector.planets) {
    ctx.fillStyle = planet.surveyed ? '#5eead4' : '#64748b';
    ctx.fillText((planet.surveyed ? '✓ ' : '○ ') + planet.name + ' — ' + planet.surface, x + 16, yy);
    yy += 20;
  }
  yy += 6;
  ctx.fillStyle = '#7fa8a0';
  ctx.fillText('—', x + 16, yy);
  yy += 20;
  for (const entry of state.log.slice(0, 8)) {
    const prefix = 'SOL ' + String(entry.sol).padStart(2, '0') + '  ';
    const lines = wrapLines(ctx, prefix + entry.text, w - 32);
    for (const line of lines.slice(0, 2)) {
      if (yy > y + h - 16) break;
      ctx.fillStyle = '#d9f7ef';
      ctx.fillText(line, x + 16, yy);
      yy += 18;
    }
    if (yy > y + h - 16) break;
  }
}
