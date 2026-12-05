// Surface sky: a three-stop gradient in the planet's own colours, a
// twinkling star field above the horizon and a low sun with a halo —
// the sky of an alien world, not a flat purple wash.
export function drawSurfaceSky(ctx, planet, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, planet.palette[2]);
  sky.addColorStop(0.45, planet.palette[0]);
  sky.addColorStop(0.75, planet.palette[2]);
  sky.addColorStop(1, '#04060f');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);
  // Horizon glow where the sky meets the ground.
  const glow = ctx.createLinearGradient(0, 480, 0, 580);
  glow.addColorStop(0, 'rgba(0,0,0,0)');
  glow.addColorStop(1, planet.palette[3] + '22');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 480, 1280, 100);
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 90; i++) {
    const x = (i * 173 + 41) % 1280;
    const y = (i * 97 + 13) % 330;
    ctx.globalAlpha = 0.25 + 0.45 * Math.abs(Math.sin(time * 0.8 + i * 1.7));
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
  const sx = 1050 + Math.sin(time * 0.1) * 10;
  const sy = 110;
  const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, 110);
  grad.addColorStop(0, planet.palette[3]);
  grad.addColorStop(0.35, planet.palette[1] + '66');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(sx, sy, 110, 0, Math.PI * 2);
  ctx.fill();
}
