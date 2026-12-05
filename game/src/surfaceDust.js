// Surface dust: drifting motes in the air and the rover's own tracks on
// the ground — the two cheapest proofs that something drove here.
export function drawSurfaceDust(ctx, state, time) {
  // Dust motes drifting across the frame.
  ctx.fillStyle = 'rgba(237, 233, 254, 0.5)';
  for (let i = 0; i < 46; i++) {
    const bx = (i * 211 + 37) % 1280;
    const by = 380 + ((i * 89) % 220);
    const x = bx + Math.sin(time * 0.5 + i) * 14;
    const y = by + Math.cos(time * 0.35 + i * 2) * 6;
    ctx.globalAlpha = 0.15 + 0.3 * Math.abs(Math.sin(time + i));
    ctx.beginPath();
    ctx.arc(x, y, 1.5 + (i % 3) * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// Wheel tracks from the drop point (x 200) to the rover, so the drive
// leaves a readable trail behind it.
export function drawRoverTracks(ctx, state) {
  const rover = state.rover;
  if (!rover.active) return;
  const from = Math.min(200, rover.x);
  const to = Math.max(200, rover.x);
  if (to - from < 30) return;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  for (let x = from; x < to; x += 26) {
    ctx.fillRect(x, 566, 12, 3);
    ctx.fillRect(x, 574, 12, 3);
  }
}
