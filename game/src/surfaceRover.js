// Surface rover: a bigger, readable rover — wide body, mast with a dish,
// antenna, headlight beam ahead and a ground shadow — so the little
// explorer reads as a vehicle, not a white box with two wheels.
export function drawSurfaceRover(ctx, state, time) {
  const x = state.rover.x;
  const y = 566;
  const moving = Math.abs(state.rover.vx) > 10;
  const bob = moving ? Math.sin(time * 14) * 1.5 : 0;
  ctx.save();
  ctx.translate(x, y + bob);
  // Ground shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 12, 40, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Headlight beam ahead of the rover.
  const beam = ctx.createLinearGradient(30, -14, 130, -6);
  beam.addColorStop(0, 'rgba(254, 243, 199, 0.35)');
  beam.addColorStop(1, 'rgba(254, 243, 199, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(30, -18);
  ctx.lineTo(130, -30);
  ctx.lineTo(130, 2);
  ctx.lineTo(30, -8);
  ctx.closePath();
  ctx.fill();
  // Wheels.
  ctx.fillStyle = '#164e63';
  for (const wx of [-24, 0, 24]) {
    ctx.beginPath();
    ctx.arc(wx, 2, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0e7490';
    ctx.beginPath();
    ctx.arc(wx, 2, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#164e63';
  }
  // Body.
  ctx.fillStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.roundRect(-34, -24, 68, 20, 4);
  ctx.fill();
  ctx.fillStyle = '#0ea5e9';
  ctx.beginPath();
  ctx.roundRect(-18, -34, 26, 12, 3);
  ctx.fill();
  // Mast + dish + antenna.
  ctx.fillStyle = '#64748b';
  ctx.fillRect(12, -44, 3, 22);
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(13, -46, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(26, -38, 8, Math.PI, Math.PI * 1.9);
  ctx.stroke();
  // Headlight + taillight.
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.arc(34, -16, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.arc(-34, -16, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
