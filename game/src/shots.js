// Shot staging: each ?shot= scene is a frozen moment of a real game state
// — same state, same renderers, same HUD — so every screenshot is a true
// render of the game's own code, staged deterministically from a seed.
import { CONFIG } from './config.js';
import { addLog, addDiscovery, showBanner } from './state.js';
import { dealBoard } from './contracts/contractBoard.js';

export function stageShot(state, name) {
  state.shot = name;
  dealBoard(state);
  if (name === 'sector') stageSector(state);
  else if (name === 'scan') stageScan(state);
  else if (name === 'surface') stageSurface(state);
  else if (name === 'debrief') stageDebrief(state);
  else stageSector(state);
  state.chart = 43;
  if (name === 'debrief') state.chart = 100;
}

function stageSector(state) {
  state.screen = 'sector';
  state.ship.x = 1700;
  state.ship.y = 750;
  state.ship.vx = 90;
  state.ship.vy = -30;
  state.ship.angle = -0.32;
  state.ship.thrusting = true;
  state.waypoint = { x: 1150, y: 720 };
  state.fuel = 620;
  state.hull = 88;
  state.supplies = 21;
  state.credits = 340;
  state.data = 1240;
  state.gale.x = 980;
  const arunika = state.sector.planets[0];
  arunika.surveyed = true;
  arunika.discovered = true;
  state.discovered = ['beacon-arunika', 'scan-site-3', 'scan-site-7'];
  state.log = [
    { sol: 14, text: 'BEACON — Arunika charted. Dawn bands logged.' },
    { sol: 14, text: 'SCAN — Derelict IV revealed at 412 km.' },
    { sol: 13, text: 'ROUTE — waypoint set for Arunika, margin 214 fuel.' },
    { sol: 13, text: 'Departed Meridian Station. The Veiled Reach is open.' },
  ];
  for (const site of state.sector.sites.slice(0, 4)) site.revealed = true;
  state.contracts.active = [
    { id: 'beacon-survey', kind: 'BeaconSurvey', name: 'Beacon Survey', brief: '', rewardCredits: 90, rewardData: 120, isDone: () => false },
  ];
}

function stageScan(state) {
  state.screen = 'sector';
  state.ship.x = 2500;
  state.ship.y = 950;
  state.ship.vx = 40;
  state.ship.vy = 0;
  state.ship.angle = 0.2;
  state.ship.thrusting = false;
  state.scan = { x: 2500, y: 950, radius: 300 };
  state.fuel = 540;
  state.hull = 81;
  state.supplies = 18;
  state.credits = 410;
  state.data = 1420;
  state.clock.sol = 15;
  state.gale.x = 700;
  const kala = state.sector.planets[2];
  kala.discovered = true;
  state.sector.planets[0].surveyed = true;
  state.sector.planets[0].discovered = true;
  state.sector.planets[1].surveyed = true;
  state.sector.planets[1].discovered = true;
  const anomaly = state.sector.sites.find((s) => s.kind === 'anomaly');
  if (anomaly) {
    anomaly.x = 2780;
    anomaly.y = 860;
    anomaly.revealed = true;
  }
  state.discovered = ['beacon-arunika', 'beacon-senja', 'kala-signal'];
  state.log = [
    { sol: 15, text: 'ANOMALY — The Kala Signal: a repeating prime-number pulse.' },
    { sol: 15, text: 'SCAN — Anomaly revealed at 288 km.' },
    { sol: 14, text: 'BEACON — Senja charted. Storm window mapped.' },
    { sol: 14, text: 'BEACON — Arunika charted. Dawn bands logged.' },
  ];
  showBanner(state, 'ANOMALY FOUND — The Kala Signal', 'Scan answered — check the log.');
  if (state.banner) state.banner.t = 1.2;
  state.contracts.active = [
    { id: 'anomaly-study', kind: 'AnomalyStudy', name: 'Anomaly Study', brief: '', rewardCredits: 70, rewardData: 200, isDone: () => false },
  ];
}

function stageSurface(state) {
  const lembayung = state.sector.planets[6];
  state.screen = 'surface';
  state.rover.active = true;
  state.rover.planetId = 'lembayung';
  state.rover.x = 500;
  state.rover.y = 0;
  state.rover.vx = 0;
  state.rover.samples = 2;
  state.rover.sampleSpots = [
    { x: 420, id: 'sample-basalt', taken: true },
    { x: 700, id: 'sample-glass', taken: true },
    { x: 1020, id: 'sample-frost', taken: false },
  ];
  state.fuel = 480;
  state.hull = 92;
  state.supplies = 16;
  state.credits = 520;
  state.data = 1680;
  state.clock.sol = 18;
  lembayung.surveyed = true;
  lembayung.discovered = true;
  state.discovered = ['beacon-lembayung', 'sample-basalt', 'sample-glass', 'kala-signal', 'ice-core', 'derelict-log', 'ruin-glyphs', 'scan-site-2', 'scan-site-5'];
  state.log = [
    { sol: 18, text: 'SAMPLE — Rover glass shard: etched with a star chart.' },
    { sol: 18, text: 'SAMPLE — Rover basalt: iron-rich, dense, older than the Reach.' },
    { sol: 18, text: 'Rover down on Lembayung — collect 3 samples.' },
    { sol: 17, text: 'BEACON — Lembayung charted. The ruin is on the surface.' },
  ];
  state.contracts.active = [
    { id: 'ruin-decipher', kind: 'RuinDecipher', name: 'Ruin Decipher', brief: '', rewardCredits: 60, rewardData: 240, isDone: () => false },
  ];
  void CONFIG;
}

function stageDebrief(state) {
  state.screen = 'debrief';
  state.won = true;
  state.grade = 'S';
  state.fuel = 210;
  state.hull = 76;
  state.supplies = 4;
  state.credits = 890;
  state.data = 2400;
  state.clock.sol = 26;
  for (const planet of state.sector.planets) {
    planet.surveyed = true;
    planet.discovered = true;
  }
  for (const site of state.sector.sites) site.done = true;
  state.discovered = [
    'beacon-arunika', 'beacon-senja', 'beacon-kala', 'beacon-samudra', 'beacon-bayu', 'beacon-tirta', 'beacon-lembayung',
    'kala-signal', 'derelict-log', 'ruin-glyphs', 'ruin-star-map', 'ice-core', 'ice-crystal', 'outpost-ledger',
    'ancient-beacon', 'storm-eye', 'ocean-vent', 'wind-song', 'glass-desert', 'violet-spore',
    'sample-basalt', 'sample-glass', 'sample-frost', 'rescue-pod',
  ];
  state.stats = {
    fuelUsed: 2840, distance: 48210, scans: 14, surveys: 7,
    landings: 7, contractsDone: 6, samples: 3, iceMined: 640,
    creditsEarned: 890, stormScans: 1,
  };
  state.log = [
    { sol: 26, text: 'CHART COMPLETE — 7/7 beacons. The Veiled Reach is mapped.' },
    { sol: 25, text: 'RESCUE — Escape pod recovered. One survivor, grateful.' },
    { sol: 24, text: 'RUIN — A star map older than Meridian Station itself.' },
    { sol: 22, text: 'SAMPLE — Rover frost bloom: it grows toward the sun.' },
  ];
  void addDiscovery;
  void addLog;
}
