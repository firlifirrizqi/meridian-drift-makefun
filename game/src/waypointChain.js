// Waypoint chain: the route is not one dashed line but a chain — ship,
// two intermediate nodes, waypoint — with the leg distances on it, so the
// cover frame shows a plan, not just a line. Wind arrows are drawn by
// windPush.js over the same nodes.
export function drawWaypointChain(ctx, state, cam) {
  const wp = state.waypoint;
  if (!wp) return;
  const x1 = state.ship.x - cam.x + 640;
  const y1 = state.ship.y - cam.y + 360;
  const x2 = wp.x - cam.x + 640;
  const y2 = wp.y - cam.y + 360;
  ctx.save();
  ctx.font = '11px monospace';
  ctx.textAlign = 'center';
  for (const f of [0.33, 0.66]) {
    const nx = x1 + (x2 - x1) * f;
    const ny = y1 + (y2 - y1) * f;
    if (nx < 12 || nx > 1268 || ny < 80 || ny > 708) continue;
    ctx.fillStyle = '#04060f';
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(nx, ny, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#5eead4';
    ctx.beginPath();
    ctx.arc(nx, ny, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
