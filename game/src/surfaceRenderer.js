// Surface renderer: the rover's view — a sky in the planet's colours, a
// dune line, rocks, a ruin silhouette and the glowing samples to collect.
export function drawSurface(ctx, state, time) {
  const planet = state.sector.planets.find((p) => p.id === state.rover.planetId)
    || state.sector.planets[0];
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, planet.palette[2]);
  sky.addColorStop(0.6, planet.palette[0]);
  sky.addColorStop(1, '#04060f');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);
  drawSurfaceStars(ctx, time);
  drawSurfaceSun(ctx, planet, time);
  drawSurfaceRuins(ctx, planet);
  drawSurfaceGround(ctx, planet, time);
  drawSurfaceSamples(ctx, state, time);
  drawRover(ctx, state, time);
}

function drawSurfaceStars(ctx, time) {
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  for (let i = 0; i < 60; i++) {
    const x = (i * 173) % 1280;
    const y = (i * 97) % 300;
    ctx.globalAlpha = 0.3 + 0.4 * Math.abs(Math.sin(time + i));
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
}

function drawSurfaceSun(ctx, planet, time) {
  const sx = 1050 + Math.sin(time * 0.1) * 10;
  const sy = 110;
  const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, 90);
  grad.addColorStop(0, planet.palette[3]);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(sx, sy, 90, 0, Math.PI * 2);
  ctx.fill();
}

function drawSurfaceRuins(ctx, planet) {
  ctx.fillStyle = planet.palette[2];
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.moveTo(880, 560);
  ctx.lineTo(920, 420);
  ctx.lineTo(960, 560);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(990, 560);
  ctx.lineTo(1020, 460);
  ctx.lineTo(1050, 560);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawSurfaceGround(ctx, planet, time) {
  ctx.fillStyle = planet.palette[2];
  ctx.beginPath();
  ctx.moveTo(0, 560);
  for (let x = 0; x <= 1280; x += 80) {
    ctx.lineTo(x, 560 + Math.sin(x * 0.01 + time * 0.05) * 8);
  }
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = planet.palette[0];
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 10; i++) {
    const x = (i * 173 + 90) % 1280;
    const y = 590 + ((i * 61) % 80);
    ctx.beginPath();
    ctx.arc(x, y, 4 + (i % 3) * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawSurfaceSamples(ctx, state, time) {
  for (const spot of state.rover.sampleSpots) {
    if (spot.taken) continue;
    const pulse = 0.6 + 0.4 * Math.sin(time * 4 + spot.x);
    ctx.fillStyle = 'rgba(94, 234, 212,' + pulse + ')';
    ctx.beginPath();
    ctx.arc(spot.x, 566, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(spot.x, 566, 16 + pulse * 4, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawRover(ctx, state, time) {
  const x = state.rover.x;
  const y = 566;
  const bob = Math.abs(state.rover.vx) > 10 ? Math.sin(time * 14) * 1.5 : 0;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(-26, -22, 52, 16);
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(-14, -30, 22, 10);
  ctx.fillStyle = '#164e63';
  ctx.beginPath();
  ctx.arc(-16, 0, 9, 0, Math.PI * 2);
  ctx.arc(16, 0, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(22, -18, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
