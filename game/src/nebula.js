// Nebula wash: big soft radial blobs that tint whole regions of the sector
// so each corner of the map has its own colour mood.
export function drawNebula(ctx, sector, cam) {
  for (const neb of sector.nebulas) {
    const sx = neb.x - cam.x + 640;
    const sy = neb.y - cam.y + 360;
    if (sx < -neb.r || sx > 1280 + neb.r || sy < -neb.r || sy > 720 + neb.r) continue;
    const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, neb.r);
    grad.addColorStop(0, hexToRgba(neb.colour, neb.alpha));
    grad.addColorStop(1, hexToRgba(neb.colour, 0));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(sx, sy, neb.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function hexToRgba(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
}
