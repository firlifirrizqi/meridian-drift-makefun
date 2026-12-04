// Scanner: a pulse that expands from the ship and answers. Anything in
// range reveals with a chime and a log line — a scan that finds something
// lands, with a banner, not a whisper.
import { CONFIG } from './config.js';
import { addDiscovery, addToast, showBanner } from './state.js';
import { spawnScanParticles } from './particles.js';

export function fireScan(state) {
  if (state.scanCooldown > 0 || state.scan) return false;
  if (state.fuel < CONFIG.scanCost) return false;
  state.fuel -= CONFIG.scanCost;
  state.scan = { x: state.ship.x, y: state.ship.y, radius: 30 };
  state.scanCooldown = CONFIG.scanCooldown;
  state.stats.scans += 1;
  spawnScanParticles(state, state.ship.x, state.ship.y);
  return true;
}

export function updateScan(state, dt) {
  if (!state.scan) return;
  state.scan.radius += 620 * dt;
  if (state.scan.radius > CONFIG.scanRange) {
    revealInRange(state);
    state.scan = null;
  }
}

function revealInRange(state) {
  let found = 0;
  for (const site of state.sector.sites) {
    if (site.revealed) continue;
    const d = Math.hypot(site.x - state.scan.x, site.y - state.scan.y);
    if (d < CONFIG.scanRange) {
      site.revealed = true;
      found += 1;
      addDiscovery(state, 'scan-' + site.id, 'SCAN — ' + site.label + ' revealed at ' + Math.round(d) + ' km.');
    }
  }
  for (const planet of state.sector.planets) {
    if (planet.discovered) continue;
    const d = Math.hypot(planet.x - state.scan.x, planet.y - state.scan.y);
    if (d < CONFIG.scanRange + planet.radius) {
      planet.discovered = true;
      found += 1;
      addDiscovery(state, 'scan-' + planet.id, 'SCAN — ' + planet.name + ' resolved: ' + planet.hazardText);
    }
  }
  if (found > 0) {
    showBanner(state, found === 1 ? 'CONTACT FOUND' : found + ' CONTACTS FOUND', 'Scan answered — check the log.');
    addToast(state, 'Scan complete: ' + found + ' new contact' + (found > 1 ? 's' : ''));
  } else {
    addToast(state, 'Scan complete: empty sky in range.');
  }
}

export function drawScanPulse(ctx, state, cam) {
  if (!state.scan) return;
  const sx = state.scan.x - cam.x + 640;
  const sy = state.scan.y - cam.y + 360;
  ctx.save();
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.8)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(sx, sy, state.scan.radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.25)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(sx, sy, state.scan.radius * 0.85, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
