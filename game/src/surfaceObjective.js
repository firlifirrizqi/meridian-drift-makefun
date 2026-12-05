// Surface objective: the rover's job line, always on screen under the
// HUD on the surface screen — samples collected, keys, and how to get
// back to orbit.
export function drawSurfaceObjective(ctx, state) {
  ctx.fillStyle = 'rgba(6, 18, 34, 0.82)';
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.35)';
  ctx.beginPath();
  ctx.roundRect(16, 76, 600, 30, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('▸ ROVER — samples ' + state.rover.samples + '/3  ·  A/D drive  ·  [E] return to orbit', 28, 95);
}
