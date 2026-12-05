// World labels: planet names, site markers and the station tag, drawn in
// world space so the map stays readable while the camera moves.
//
// No-overlap rules (the v1 cover lost labels behind the discovery log):
// a label whose box would intersect the log panel is shifted left until
// it clears the panel; if the shift would drag it more than 140 px from
// what it names, it is skipped instead — a half-hidden label is worse
// than none. The beacon hint is short on purpose: '◆ BEACON — [E] survey'.
import { LOG_PANEL } from './discoveryLog.js';

function boxHitsLogPanel(cx, halfW, y) {
  return y >= LOG_PANEL.y - 14 && y <= LOG_PANEL.y + LOG_PANEL.h + 14
    && cx + halfW > LOG_PANEL.x && cx - halfW < LOG_PANEL.x + LOG_PANEL.w;
}

// Shift a centred label left until it clears the log panel; null when the
// shift would detach it from the thing it names.
function clearOfPanel(cx, halfW, y) {
  if (!boxHitsLogPanel(cx, halfW, y)) return cx;
  const shifted = LOG_PANEL.x - halfW - 10;
  if (Math.abs(shifted - cx) > 140) return null;
  return shifted;
}

export function drawLabels(ctx, state, cam) {
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  for (const planet of state.sector.planets) {
    const sx = planet.x - cam.x + 640;
    const sy = planet.y - cam.y + 360;
    if (sx < -120 || sx > 1400 || sy < -120 || sy > 840) continue;
    const nameY = sy + planet.radius + 20;
    ctx.fillStyle = planet.surveyed ? '#5eead4' : '#d9f7ef';
    const nameW = ctx.measureText(planet.name.toUpperCase()).width / 2;
    const lx = clearOfPanel(Math.max(nameW + 8, Math.min(1280 - nameW - 8, sx)), nameW, nameY);
    if (lx !== null) ctx.fillText(planet.name.toUpperCase(), lx, nameY);
    if (!planet.surveyed) {
      ctx.fillStyle = '#fbbf24';
      ctx.font = '11px monospace';
      const sub = '◆ BEACON — [E] survey';
      const subW = ctx.measureText(sub).width / 2;
      const subY = sy + planet.radius + 36;
      const subX = clearOfPanel(Math.max(subW + 8, Math.min(1280 - subW - 8, sx)), subW, subY);
      if (subX !== null) ctx.fillText(sub, subX, subY);
      ctx.font = 'bold 13px monospace';
    }
  }
  for (const site of state.sector.sites) {
    if (!site.revealed) continue;
    const sx = site.x - cam.x + 640;
    const sy = site.y - cam.y + 360;
    if (sx < 0 || sx > 1280 || sy < -80 || sy > 800) continue;
    const label = (site.done ? '✓ ' : '◇ ') + site.label.toUpperCase();
    const halfW = ctx.measureText(label).width / 2;
    const ly = sy - 16;
    const lx = clearOfPanel(Math.max(halfW + 8, Math.min(1280 - halfW - 8, sx)), halfW, ly);
    if (lx === null) continue;
    ctx.fillStyle = site.done ? '#5eead4' : '#fbbf24';
    ctx.fillText(label, lx, ly);
  }
  const sx = 420 - cam.x + 640;
  const sy = 1400 - cam.y + 360;
  ctx.fillStyle = '#7dd3fc';
  ctx.fillText('MERIDIAN STATION', sx, sy - 26);
}
