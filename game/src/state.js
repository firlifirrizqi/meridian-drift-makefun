// The whole game in one object. Every system reads and writes this state;
// nothing else holds game truth, so a shot can stage it and a save can read it.
import { CONFIG } from './config.js';
import { generateSector } from './sectorGenerator.js';
import { createClock } from './timeSystem.js';

export function createState(seed) {
  const sector = generateSector(seed);
  return {
    seed,
    sector,
    screen: 'title',
    paused: false,
    muted: false,
    clock: createClock(),
    ship: {
      x: CONFIG.station.x + 120, y: CONFIG.station.y,
      vx: 0, vy: 0, angle: 0, thrusting: false,
    },
    waypoint: null,
    fuel: 620,
    fuelMax: CONFIG.fuelMax,
    hull: 88,
    hullMax: CONFIG.hullMax,
    supplies: 21,
    credits: 340,
    data: 1240,
    chart: 0,
    log: [
      { sol: 14, text: 'Departed Meridian Station. The Veiled Reach is open.' },
      { sol: 14, text: 'Galefront sighted on the far edge. It moves every Sol.' },
    ],
    discovered: [],
    contracts: { board: [], active: [], done: [] },
    refits: { owned: [] },
    scan: null,
    scanCooldown: 0,
    survey: null,
    gale: { x: CONFIG.galeStartX },
    icing: 0,
    icingPeak: 0,
    turnaround: null,
    rover: { active: false, x: 0, y: 0, vx: 0, samples: 0, planetId: null },
    banner: null,
    toasts: [],
    particles: [],
    interactTarget: null,
    stationOpen: false,
    shopTab: 'contracts',
    won: false,
    loseReason: '',
    grade: '',
    stats: {
      fuelUsed: 0, distance: 0, scans: 0, surveys: 0,
      landings: 0, contractsDone: 0, samples: 0, iceMined: 0,
      creditsEarned: 0, stormScans: 0,
    },
    hover: null,
    mouse: { x: 0, y: 0, down: false },
    shot: null,
  };
}

export function addLog(state, text) {
  state.log.unshift({ sol: state.clock.sol, text });
  if (state.log.length > 8) state.log.length = 8;
}

export function addDiscovery(state, id, text) {
  if (state.discovered.includes(id)) return false;
  state.discovered.push(id);
  addLog(state, text);
  return true;
}

export function addToast(state, text, sub) {
  state.toasts.push({ text, sub: sub || '', t: 0 });
  if (state.toasts.length > 3) state.toasts.shift();
}

export function showBanner(state, text, sub) {
  state.banner = { text, sub: sub || '', t: 0 };
}
