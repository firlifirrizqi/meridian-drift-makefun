// Parallax starfield: three depth layers that drift against the camera so
// the sector feels deep instead of flat.
export function drawStarfield(ctx, sector, cam, time) {
  for (const star of sector.stars) {
    const depth = 0.25 + star.layer * 0.2;
    const sx = star.x * depth - cam.x * depth + 640;
    const sy = star.y * depth - cam.y * depth + 360;
    if (sx < -4 || sx > 1284 || sy < -4 || sy > 724) continue;
    const twinkle = 0.55 + 0.45 * Math.sin(time * 1.4 + star.tw);
    ctx.globalAlpha = twinkle * (0.35 + star.layer * 0.2);
    ctx.fillStyle = star.layer === 3 ? '#e0f2fe' : '#94a3b8';
    ctx.beginPath();
    ctx.arc(sx, sy, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
