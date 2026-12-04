// Notifications: the big discovery banner that lands centre-screen, and
// the small toasts that stack under it. A discovery that lands is felt.
export function drawBanner(ctx, state) {
  const banner = state.banner;
  if (!banner) return;
  const alpha = banner.t < 0.4 ? banner.t / 0.4 : banner.t > 2.6 ? Math.max(0, 1 - (banner.t - 2.6) / 0.6) : 1;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = 'rgba(6, 18, 34, 0.88)';
  ctx.strokeStyle = '#5eead4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(340, 150, 600, 84, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 26px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(banner.text, 640, 188);
  ctx.fillStyle = '#d9f7ef';
  ctx.font = '14px monospace';
  ctx.fillText(banner.sub, 640, 214);
  ctx.restore();
}

export function drawToasts(ctx, state) {
  let y = 250;
  ctx.textAlign = 'center';
  for (const toast of state.toasts) {
    const alpha = toast.t > 3.4 ? Math.max(0, 1 - (toast.t - 3.4) / 0.6) : 1;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = 'rgba(6, 18, 34, 0.8)';
    ctx.beginPath();
    ctx.roundRect(440, y, 400, toast.sub ? 46 : 28, 6);
    ctx.fill();
    ctx.fillStyle = '#d9f7ef';
    ctx.font = '13px monospace';
    ctx.fillText(toast.text, 640, y + 18);
    if (toast.sub) {
      ctx.fillStyle = '#7fa8a0';
      ctx.font = '12px monospace';
      ctx.fillText(toast.sub, 640, y + 36);
    }
    ctx.restore();
    y += toast.sub ? 54 : 36;
  }
}

export function updateNotifications(state, dt) {
  if (state.banner) {
    state.banner.t += dt;
    if (state.banner.t > 3.2) state.banner = null;
  }
  for (const toast of state.toasts) toast.t += dt;
  state.toasts = state.toasts.filter((t) => t.t < 4);
}
