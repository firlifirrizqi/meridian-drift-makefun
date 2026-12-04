// Planet painter: each world gets its palette bands, a terminator shadow,
// an atmosphere glow and, where it has one, a ring — so a planet reads as
// a place in one frame, not a coloured ball.
export function drawPlanet(ctx, planet, cam, time) {
  const sx = planet.x - cam.x + 640;
  const sy = planet.y - cam.y + 360;
  const r = planet.radius;
  if (sx < -r * 2 || sx > 1280 + r * 2 || sy < -r * 2 || sy > 720 + r * 2) return;
  if (planet.ring) drawPlanetRing(ctx, sx, sy, r, planet.ringColour);
  const grad = ctx.createRadialGradient(sx - r * 0.35, sy - r * 0.35, r * 0.1, sx, sy, r);
  grad.addColorStop(0, planet.palette[3]);
  grad.addColorStop(0.45, planet.palette[1]);
  grad.addColorStop(0.8, planet.palette[0]);
  grad.addColorStop(1, planet.palette[2]);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(sx, sy, r, 0, Math.PI * 2);
  ctx.fill();
  drawPlanetBands(ctx, sx, sy, r, planet, time);
  drawPlanetShadow(ctx, sx, sy, r);
  ctx.strokeStyle = planet.atmosphere;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(sx, sy, r + 2, 0, Math.PI * 2);
  ctx.stroke();
  if (planet.hazard === 'storm') drawStormSwirl(ctx, sx, sy, r, time);
  if (planet.surveyed) drawSurveyedTick(ctx, sx, sy - r - 14);
}

function drawPlanetRing(ctx, sx, sy, r, colour) {
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(-0.32);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.7, r * 0.42, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.95, r * 0.5, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawPlanetBands(ctx, sx, sy, r, planet, time) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(sx, sy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = planet.palette[2];
  for (let i = 0; i < 4; i++) {
    const yy = sy - r + (i + 0.5) * (r / 2) + Math.sin(time * 0.3 + i * 2) * 3;
    ctx.fillRect(sx - r, yy, r * 2, r * 0.16);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function drawPlanetShadow(ctx, sx, sy, r) {
  const grad = ctx.createLinearGradient(sx - r, sy - r, sx + r, sy + r);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(sx, sy, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawStormSwirl(ctx, sx, sy, r, time) {
  ctx.save();
  ctx.strokeStyle = 'rgba(221, 214, 254, 0.7)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    const a0 = time * 0.6 + i * 2.1;
    ctx.beginPath();
    ctx.arc(sx, sy, r * (0.35 + i * 0.2), a0, a0 + 1.9);
    ctx.stroke();
  }
  ctx.restore();
}

function drawSurveyedTick(ctx, x, y) {
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 15px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('✓ CHARTED', x, y);
}
