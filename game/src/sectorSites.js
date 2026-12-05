// Sector sites: the revealed derelicts, ruins, anomalies, ice and
// outposts drawn in world space. Markers sit on the map; their labels
// are drawn by labels.js, which owns the no-overlap rules.
export function drawSectorSites(ctx, state, cam, time) {
  for (const site of state.sector.sites) {
    if (!site.revealed) continue;
    const sx = site.x - cam.x + 640;
    const sy = site.y - cam.y + 360;
    if (sx < -40 || sx > 1320 || sy < -40 || sy > 760) continue;
    const pulse = 0.6 + 0.4 * Math.sin(time * 3 + site.seed);
    ctx.save();
    ctx.strokeStyle = site.done ? 'rgba(94, 234, 212, 0.6)' : 'rgba(251, 191, 36,' + pulse + ')';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (site.kind === 'anomaly') {
      ctx.arc(sx, sy, 12 + pulse * 5, 0, Math.PI * 2);
    } else if (site.kind === 'ice') {
      ctx.rect(sx - 10, sy - 10, 20, 20);
    } else {
      ctx.moveTo(sx, sy - 12);
      ctx.lineTo(sx + 12, sy);
      ctx.lineTo(sx, sy + 12);
      ctx.lineTo(sx - 12, sy);
      ctx.closePath();
    }
    ctx.stroke();
    ctx.fillStyle = site.done ? '#5eead4' : '#fbbf24';
    ctx.beginPath();
    ctx.arc(sx, sy, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
