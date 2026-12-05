// Planet in the surface sky: a big ringed gas giant hanging over the
// horizon, so the ground you drive on reads as one moon of a larger
// system. Fixed and deterministic — the same giant, every visit.
export function drawSurfacePlanet(ctx, time) {
  const sx = 240;
  const sy = 150;
  const r = 78;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(-0.28);
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.5)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.8, r * 0.42, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 2.05, r * 0.5, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  const grad = ctx.createRadialGradient(sx - r * 0.3, sy - r * 0.3, r * 0.1, sx, sy, r);
  grad.addColorStop(0, '#fef9c3');
  grad.addColorStop(0.5, '#f59e0b');
  grad.addColorStop(1, '#92400e');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(sx, sy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(sx, sy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.globalAlpha = 0.3;
  ctx.fillStyle = '#78350f';
  for (let i = 0; i < 3; i++) {
    const yy = sy - r + (i + 0.6) * (r / 1.6) + Math.sin(time * 0.2 + i) * 2;
    ctx.fillRect(sx - r, yy, r * 2, r * 0.14);
  }
  ctx.globalAlpha = 1;
  // Terminator shadow, clipped to the disc so it never leaks into the sky.
  const shade = ctx.createLinearGradient(sx - r, sy - r, sx + r, sy + r);
  shade.addColorStop(0, 'rgba(0,0,0,0)');
  shade.addColorStop(1, 'rgba(0,0,0,0.4)');
  ctx.fillStyle = shade;
  ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
  ctx.restore();
}
