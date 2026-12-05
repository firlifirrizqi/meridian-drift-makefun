// The Galefront: a storm wall that eats the sector from the left, one step
// per Sol. It is the clock you can see — every route is raced against it.
// This file owns the crimson wash; the wavy front line and its tag live in
// stormFront.js, where they can be placed clear of the HUD.
import { CONFIG } from './config.js';

export function drawGalefront(ctx, state, cam, time) {
  const gx = state.gale.x - cam.x + 640;
  if (gx < -420 || gx > 1300) return;
  const grad = ctx.createLinearGradient(gx - 360, 0, gx + 40, 0);
  grad.addColorStop(0, 'rgba(190, 24, 93, 0)');
  grad.addColorStop(0.75, 'rgba(190, 24, 93, 0.22)');
  grad.addColorStop(1, 'rgba(190, 24, 93, 0.55)');
  ctx.fillStyle = grad;
  ctx.fillRect(gx - 360, 0, 400, 720);
  void time;
}

export function galeDistanceToStation(state) {
  return Math.max(0, Math.round(CONFIG.station.x - state.gale.x));
}
