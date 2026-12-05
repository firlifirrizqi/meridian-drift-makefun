// Surface samples: the glowing sample markers, each with its own label
// so the goal reads without opening the log — a taken sample shows a
// check, an open one pulses and names itself.
const SAMPLE_NAMES = {
  'sample-basalt': 'BASALT',
  'sample-glass': 'GLASS SHARD',
  'sample-frost': 'FROST BLOOM',
};

export function drawSurfaceSamples(ctx, state, time) {
  ctx.textAlign = 'center';
  for (const spot of state.rover.sampleSpots) {
    const label = SAMPLE_NAMES[spot.id] || 'SAMPLE';
    const y = 566;
    if (spot.taken) {
      ctx.fillStyle = '#5eead4';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('✓ ' + label, spot.x, y - 34);
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(spot.x, y, 10, 0, Math.PI * 2);
      ctx.stroke();
      continue;
    }
    const pulse = 0.6 + 0.4 * Math.sin(time * 4 + spot.x);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('◇ ' + label, spot.x, y - 34);
    ctx.fillStyle = 'rgba(94, 234, 212,' + pulse + ')';
    ctx.beginPath();
    ctx.arc(spot.x, y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(spot.x, y, 16 + pulse * 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(94, 234, 212, 0.9)';
    ctx.beginPath();
    ctx.arc(spot.x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.textAlign = 'left';
}
