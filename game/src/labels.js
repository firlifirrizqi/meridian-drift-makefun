// World labels: planet names, site markers and the station tag, drawn in
// world space so the map stays readable while the camera moves.
export function drawLabels(ctx, state, cam) {
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  for (const planet of state.sector.planets) {
    const sx = planet.x - cam.x + 640;
    const sy = planet.y - cam.y + 360;
    if (sx < -120 || sx > 1400 || sy < -120 || sy > 840) continue;
    ctx.fillStyle = planet.surveyed ? '#5eead4' : '#d9f7ef';
    const nameW = ctx.measureText(planet.name.toUpperCase()).width / 2;
    const lx = Math.max(nameW + 8, Math.min(1280 - nameW - 8, sx));
    ctx.fillText(planet.name.toUpperCase(), lx, sy + planet.radius + 20);
    if (!planet.surveyed) {
      ctx.fillStyle = '#fbbf24';
      ctx.font = '11px monospace';
      const sub = '◆ BEACON — press E nearby to survey';
      const subW = ctx.measureText(sub).width / 2;
      const subX = Math.max(subW + 8, Math.min(1280 - subW - 8, sx));
      ctx.fillText(sub, subX, sy + planet.radius + 36);
      ctx.font = 'bold 13px monospace';
    }
  }
  for (const site of state.sector.sites) {
    if (!site.revealed) continue;
    const sx = site.x - cam.x + 640;
    const sy = site.y - cam.y + 360;
    if (sx < 0 || sx > 1280 || sy < -80 || sy > 800) continue;
    const label = (site.done ? '✓ ' : '◇ ') + site.label.toUpperCase();
    const halfW = ctx.measureText(label).width / 2;
    const lx = Math.max(halfW + 8, Math.min(1280 - halfW - 8, sx));
    ctx.fillStyle = site.done ? '#5eead4' : '#fbbf24';
    ctx.fillText(label, lx, sy - 16);
  }
  const sx = 420 - cam.x + 640;
  const sy = 1400 - cam.y + 360;
  ctx.fillStyle = '#7dd3fc';
  ctx.fillText('MERIDIAN STATION', sx, sy - 26);
}
