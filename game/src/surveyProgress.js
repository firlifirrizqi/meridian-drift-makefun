// Survey progress ring: while a beacon survey runs, a ring fills around
// the ship so the player sees the lock happening.
export function drawSurveyProgress(ctx, state) {
  const survey = state.survey;
  if (!survey) return;
  const cam = { x: Math.max(640, Math.min(4200 - 640, state.ship.x)), y: Math.max(360, Math.min(2800 - 360, state.ship.y)) };
  const sx = state.ship.x - cam.x + 640;
  const sy = state.ship.y - cam.y + 360;
  const frac = survey.t / survey.duration;
  ctx.save();
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.3)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(sx, sy, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#5eead4';
  ctx.beginPath();
  ctx.arc(sx, sy, 34, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#d9f7ef';
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SURVEYING ' + survey.planet.name.toUpperCase(), sx, sy - 44);
  ctx.restore();
}
