// Ice mining: hold E at an ice deposit and the drill turns ring ice into
// fuel. The Reach's only free fuel — the reason long routes are possible.
import { CONFIG } from './config.js';
import { addDiscovery, addLog } from './state.js';

export function mineIce(state, dt) {
  if (state.fuel >= state.fuelMax) return;
  const gained = CONFIG.iceFuelPerSec * dt;
  state.fuel = Math.min(state.fuelMax, state.fuel + gained);
  state.stats.iceMined += gained;
}

export function iceDepositNear(state) {
  for (const site of state.sector.sites) {
    if (site.kind !== 'ice' || !site.revealed || site.done) continue;
    const d = Math.hypot(site.x - state.ship.x, site.y - state.ship.y);
    if (d < CONFIG.interactRange) return site;
  }
  return null;
}

export function finishIceSite(state, site) {
  site.done = true;
  addDiscovery(state, 'ice-core', 'ICE — ' + site.label + ' exhausted. Tanks full, drill stowed.');
  addLog(state, 'Ice deposit depleted — the drill moves on.');
}
