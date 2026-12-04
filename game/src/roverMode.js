// Rover mode: drop to a beacon world's surface and drive for samples.
// Three samples complete the survey from the ground — the rover is the
// second half of the "ship or rover" the screenshots must show.
import { CONFIG } from './config.js';
import { addDiscovery, addLog, addToast } from './state.js';

const SAMPLE_IDS = ['sample-basalt', 'sample-glass', 'sample-frost'];
const SAMPLE_TEXT = {
  'sample-basalt': 'SAMPLE — Rover basalt: iron-rich, dense, older than the Reach.',
  'sample-glass': 'SAMPLE — Rover glass shard: etched with a star chart.',
  'sample-frost': 'SAMPLE — Rover frost bloom: it grows toward the sun.',
};

export function deployRover(state, planet) {
  state.rover.active = true;
  state.rover.planetId = planet.id;
  state.rover.x = 200;
  state.rover.y = 0;
  state.rover.vx = 0;
  state.rover.samples = 0;
  state.rover.sampleSpots = [420, 700, 1020].map((x, i) => ({ x, id: SAMPLE_IDS[i], taken: false }));
  state.screen = 'surface';
  addLog(state, 'Rover down on ' + planet.name + ' — collect 3 samples.');
}

export function updateRover(state, keys, dt) {
  const rover = state.rover;
  if (!rover.active) return;
  let ax = 0;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) ax -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) ax += 1;
  rover.vx += ax * 900 * dt;
  rover.vx *= Math.max(0, 1 - 3 * dt);
  rover.x = Math.max(40, Math.min(1240, rover.x + rover.vx * dt));
  for (const spot of rover.sampleSpots) {
    if (spot.taken) continue;
    if (Math.abs(rover.x - spot.x) < 46) {
      spot.taken = true;
      rover.samples += 1;
      state.stats.samples += 1;
      state.data += 60;
      addDiscovery(state, spot.id, SAMPLE_TEXT[spot.id]);
      addToast(state, 'Sample collected (' + rover.samples + '/3)', '+60 survey data');
      if (rover.samples >= CONFIG.sampleGoal) {
        addLog(state, 'All samples on ' + rover.planetId + ' collected. Return to orbit (E).');
      }
    }
  }
}

export function returnToOrbit(state) {
  const planet = state.sector.planets.find((p) => p.id === state.rover.planetId);
  state.rover.active = false;
  state.screen = 'sector';
  if (planet) {
    state.ship.x = planet.x + planet.radius + 120;
    state.ship.y = planet.y;
    state.ship.vx = 0;
    state.ship.vy = 0;
  }
  addLog(state, 'Rover recovered. Back in orbit.');
}

export function roverDone(state) {
  return state.rover.samples >= CONFIG.sampleGoal;
}
