// Game over: the run ends here — hull gone, stranded, or the Galefront
// closed the Reach. The log stays visible, so the loss reads as a story.
export function drawGameOver(ctx, state) {
  ctx.fillStyle = 'rgba(4, 6, 15, 0.92)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#fb7185';
  ctx.font = 'bold 44px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SIGNAL LOST', 640, 200);
  ctx.fillStyle = '#d9f7ef';
  ctx.font = '17px monospace';
  wrapCentre(ctx, state.loseReason || 'KM Cakrawala did not come home.', 640, 250, 800);
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '15px monospace';
  const rows = [
    'Chart: ' + state.chart + '%  ·  Beacons: ' + state.sector.planets.filter((p) => p.surveyed).length + ' / 7',
    'Discoveries: ' + state.discovered.length + '  ·  Sols flown: ' + state.clock.totalSols,
  ];
  ctx.fillText(rows[0], 640, 330);
  ctx.fillText(rows[1], 640, 358);
  ctx.fillStyle = '#d9f7ef';
  ctx.font = '14px monospace';
  ctx.fillText('Press R to fly again — the Reach is still out there.', 640, 430);
}

function wrapCentre(ctx, text, x, y, maxWidth) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += 24;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}
