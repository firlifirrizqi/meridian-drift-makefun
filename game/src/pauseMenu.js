// Pause menu: a quiet overlay with the run so far and the keys to resume.
// Nothing advances while it is up.
export function drawPause(ctx, state) {
  ctx.fillStyle = 'rgba(4, 6, 15, 0.72)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#e0f2fe';
  ctx.font = 'bold 36px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('PAUSED', 640, 280);
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '15px monospace';
  ctx.fillText('Chart ' + state.chart + '%  ·  ' + state.discovered.length + ' discoveries  ·  Fuel ' + Math.round(state.fuel), 640, 320);
  ctx.fillStyle = '#d9f7ef';
  ctx.font = '14px monospace';
  ctx.fillText('Press P to resume', 640, 360);
}
