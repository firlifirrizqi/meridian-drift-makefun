// Surface ruins: mesas on the far ridge, a broken monolith arch on the
// left, two ruined spires on the right and scattered rocks on the ground
// — the ruin world finally looks like a place with a past. Positions are
// fixed so the sample lane (x 420 / 700 / 1020) always stays clear.
export function drawSurfaceRuins(ctx, planet) {
  // Far ridge — a darker dune line behind the ground.
  ctx.fillStyle = planet.palette[2];
  ctx.globalAlpha = 0.6;
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(180, 500);
  ctx.lineTo(360, 545);
  ctx.lineTo(560, 505);
  ctx.lineTo(780, 548);
  ctx.lineTo(980, 512);
  ctx.lineTo(1180, 546);
  ctx.lineTo(1280, 520);
  ctx.lineTo(1280, 560);
  ctx.lineTo(0, 560);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  // Left mesa stack.
  ctx.fillStyle = planet.palette[2];
  ctx.beginPath();
  ctx.moveTo(40, 560);
  ctx.lineTo(80, 470);
  ctx.lineTo(190, 470);
  ctx.lineTo(230, 560);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(120, 470);
  ctx.lineTo(140, 420);
  ctx.lineTo(180, 420);
  ctx.lineTo(200, 470);
  ctx.closePath();
  ctx.fill();
  // Broken monolith arch — the ruin's gate, left of the sample lane.
  ctx.fillStyle = planet.palette[2];
  ctx.globalAlpha = 0.9;
  ctx.fillRect(300, 430, 22, 130);
  ctx.fillRect(378, 430, 22, 130);
  ctx.save();
  ctx.translate(350, 430);
  ctx.rotate(0.12);
  ctx.fillRect(-62, -14, 124, 22);
  ctx.restore();
  ctx.globalAlpha = 1;
  // Right ruined spires — two dark triangles, taller than the v1 pair.
  ctx.fillStyle = planet.palette[2];
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.moveTo(1100, 560);
  ctx.lineTo(1140, 400);
  ctx.lineTo(1180, 560);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1200, 560);
  ctx.lineTo(1230, 450);
  ctx.lineTo(1260, 560);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  // Scattered rocks on the ground, clear of the sample spots.
  ctx.fillStyle = planet.palette[0];
  ctx.globalAlpha = 0.55;
  const rocks = [[70, 610, 9], [250, 640, 6], [560, 620, 8], [820, 650, 6], [1150, 620, 9], [60, 680, 7], [940, 690, 5]];
  for (const [x, y, r] of rocks) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
