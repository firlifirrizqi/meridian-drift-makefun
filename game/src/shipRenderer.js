// KM Cakrawala — a long survey skiff with solar wings, drawn as one
// recognisable silhouette plus a thrust flame that shows the burn.
export function drawShip(ctx, ship, cam, time) {
  const sx = ship.x - cam.x + 640;
  const sy = ship.y - cam.y + 360;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(ship.angle);
  if (ship.thrusting) drawThrustFlame(ctx, time);
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(18, 0);
  ctx.lineTo(-10, -7);
  ctx.lineTo(-14, -3);
  ctx.lineTo(-14, 3);
  ctx.lineTo(-10, 7);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#0ea5e9';
  ctx.beginPath();
  ctx.moveTo(10, 0);
  ctx.lineTo(-2, -4);
  ctx.lineTo(-6, 0);
  ctx.lineTo(-2, 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#164e63';
  ctx.fillRect(-4, -16, 10, 4);
  ctx.fillRect(-4, 12, 10, 4);
  ctx.fillStyle = '#5eead4';
  ctx.beginPath();
  ctx.arc(4, 0, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  drawShipHalo(ctx, sx, sy, time);
}

function drawThrustFlame(ctx, time) {
  const flick = 14 + Math.sin(time * 31) * 4 + Math.sin(time * 47) * 2;
  const grad = ctx.createLinearGradient(-14, 0, -14 - flick, 0);
  grad.addColorStop(0, 'rgba(251, 191, 36, 0.95)');
  grad.addColorStop(0.5, 'rgba(249, 115, 22, 0.7)');
  grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(-14, -4);
  ctx.lineTo(-14 - flick, 0);
  ctx.lineTo(-14, 4);
  ctx.closePath();
  ctx.fill();
}

function drawShipHalo(ctx, sx, sy, time) {
  ctx.strokeStyle = 'rgba(94, 234, 212, ' + (0.25 + 0.1 * Math.sin(time * 2)) + ')';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(sx, sy, 24, 0, Math.PI * 2);
  ctx.stroke();
}
