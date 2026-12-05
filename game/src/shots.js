// Shot staging: each ?shot= scene is a frozen moment of a real game state
// — same state, same renderers, same HUD — so every screenshot is a true
// render of the game's own code, staged deterministically from a seed.
//
// v2 staging (the v1 cover was half-empty: Senja cut off at the top edge,
// the Galefront off-screen, the middle of the frame black):
//   sector  — ship between Arunika and Senja so both worlds sit whole in
//             frame, Galefront visible at the left edge, a storm cell on
//             the route with wind arrows, waypoint chain, turnaround strip.
//   scan    — ship inside a storm cell near Kala: storm chip, icing on
//             the hull, Storm Recon payoff in the log. Ship at y 1000 so
//             Senja sits fully off-frame instead of half-cut at the top;
//             the anomaly sits below the banner, the cell wraps the ship.
//   surface — rover on Lembayung with the enriched ground (ruins, mesas,
//             ringed giant in the sky, named samples, tracks, dust).
//   debrief — chart complete plus the last-turnaround receipt and storm
//             statistics.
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
  // Ship between Arunika (1150,720) and Senja (1950,520): camera (1600,700)
  // puts Arunika at screen (190,380) and Senja at (990,180) — both whole.
  state.ship.x = 1600;
  state.ship.y = 700;
  state.ship.vx = -90;
  state.ship.vy = 0;
  state.ship.angle = Math.PI;
  state.ship.thrusting = true;
  state.waypoint = { x: 1150, y: 720 };
  state.fuel = 620;
  state.hull = 88;
  state.supplies = 21;
  state.credits = 340;
  state.data = 1240;
  state.icing = 22;
  state.icingPeak = 22;
  state.gale.x = 1080;
  // A storm cell sitting on the route to Arunika, so the wind arrows and
  // the storm chip read on the cover frame.
  const cell = state.sector.stormCells[0];
  if (cell) {
    cell.x = 1380;
    cell.y = 640;
    cell.r = 150;
    cell.vx = 8;
    cell.vy = 0;
  }
  const arunika = state.sector.planets[0];
  arunika.surveyed = true;
  arunika.discovered = true;
  state.discovered = ['beacon-arunika', 'scan-site-3', 'scan-site-7'];
  state.log = [
    { sol: 14, text: 'BEACON — Arunika charted. Dawn bands logged.' },
    { sol: 14, text: 'SCAN — Derelict IV at 412 km.' },
    { sol: 13, text: 'ROUTE — waypoint set, margin 214 fuel.' },
    { sol: 13, text: 'Departed Meridian Station. Reach open.' },
  ];
  for (const site of state.sector.sites.slice(0, 4)) site.revealed = true;
  state.turnaround = {
    planet: 'Arunika', grade: 'A', refuel: 46, repair: 18,
    credits: 340, next: 'Storm Recon +130 cr', t: 0,
  };
  state.contracts.active = [
    { id: 'beacon-survey', kind: 'BeaconSurvey', name: 'Beacon Survey', brief: '', rewardCredits: 90, rewardData: 120, isDone: () => false },
  ];
}

function stageScan(state) {
  state.screen = 'sector';
  state.ship.x = 2500;
  state.ship.y = 1000;
  state.ship.vx = 40;
  state.ship.vy = 0;
  state.ship.angle = 0.2;
  state.ship.thrusting = false;
  state.scan = { x: 2500, y: 1000, radius: 300 };
  state.fuel = 540;
  state.hull = 81;
  state.supplies = 18;
  state.credits = 410;
  state.data = 1420;
  state.clock.sol = 15;
  state.gale.x = 700;
  // Ship inside a storm cell: storm chip, hull icing and the recon payoff.
  const cell = state.sector.stormCells[1];
  if (cell) {
    cell.x = 2450;
    cell.y = 950;
    cell.r = 130;
    cell.vx = 8;
    cell.vy = 0;
  }
  state.icing = 48;
  state.icingPeak = 48;
  state.stats.stormScans = 1;
  const kala = state.sector.planets[2];
  kala.discovered = true;
  state.sector.planets[0].surveyed = true;
  state.sector.planets[0].discovered = true;
  state.sector.planets[1].surveyed = true;
  state.sector.planets[1].discovered = true;
  const anomaly = state.sector.sites.find((s) => s.kind === 'anomaly');
  if (anomaly) {
    // Below the banner (banner ends y 234) and clear of the log panel.
    anomaly.x = 2780;
    anomaly.y = 1000;
    anomaly.revealed = true;
  }
  state.discovered = ['beacon-arunika', 'beacon-senja', 'kala-signal', 'storm-eye'];
  state.log = [
    { sol: 15, text: 'STORM — Senja window mapped. Recon +160 data.' },
    { sol: 15, text: 'ANOMALY — The Kala Signal: prime-number pulse.' },
    { sol: 15, text: 'SCAN — Anomaly revealed at 288 km.' },
    { sol: 14, text: 'BEACON — Senja charted. Storm window mapped.' },
  ];
  showBanner(state, 'ANOMALY FOUND — The Kala Signal', 'Scan answered — check the log.');
  if (state.banner) state.banner.t = 1.2;
  state.contracts.active = [
    { id: 'storm-recon', kind: 'StormRecon', name: 'Storm Recon', brief: '', rewardCredits: 130, rewardData: 160, isDone: () => false },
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
    { sol: 18, text: 'SAMPLE — Rover basalt: iron-rich, older than the Reach.' },
    { sol: 18, text: 'Rover down on Lembayung — collect 3 samples.' },
    { sol: 17, text: 'BEACON — Lembayung charted. The ruin waits.' },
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
  state.icingPeak = 61;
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
    creditsEarned: 890, stormScans: 2,
  };
  state.turnaround = {
    planet: 'Lembayung', grade: 'S', refuel: 95, repair: 36,
    credits: 890, next: 'Storm Recon +130 cr', t: 0,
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
