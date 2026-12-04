// Route line: the planned path from the ship to its waypoint, dashed teal,
// with a distance readout at the midpoint so the route reads as a decision.
export function drawRouteLine(ctx, state, cam) {
  const wp = state.waypoint;
  if (!wp) return;
  const x1 = state.ship.x - cam.x + 640;
  const y1 = state.ship.y - cam.y + 360;
  const x2 = wp.x - cam.x + 640;
  const y2 = wp.y - cam.y + 360;
  ctx.save();
  ctx.setLineDash([8, 7]);
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#5eead4';
  ctx.beginPath();
  ctx.arc(x2, y2, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5eead4';
  ctx.beginPath();
  ctx.arc(x2, y2, 11, 0, Math.PI * 2);
  ctx.stroke();
  const dist = Math.hypot(wp.x - state.ship.x, wp.y - state.ship.y);
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#d9f7ef';
  ctx.fillText(Math.round(dist) + ' km', (x1 + x2) / 2, (y1 + y2) / 2 - 10);
  ctx.restore();
}
