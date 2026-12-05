// Builds the Veiled Reach from a seed: fixed beacon worlds (hand-placed so
// every route reads the same) plus seeded stars, nebulae, minor sites and
// the four drifting storm cells that make the weather.
import { CONFIG } from './config.js';
import { createRng, range, rangeInt, pick } from './random.js';
import { PLANETS } from './planetCatalog.js';
import { createStormCells } from './stormCells.js';

const SITE_KINDS = [
  { kind: 'derelict', label: 'Derelict', weight: 3 },
  { kind: 'ruin', label: 'Alien Ruin', weight: 2 },
  { kind: 'anomaly', label: 'Anomaly', weight: 2 },
  { kind: 'ice', label: 'Ice Deposit', weight: 3 },
  { kind: 'outpost', label: 'Trade Outpost', weight: 2 },
  { kind: 'beacon', label: 'Ancient Beacon', weight: 2 },
];

export function generateSector(seed) {
  const rng = createRng(seed);
  const stars = [];
  for (let i = 0; i < 420; i++) {
    stars.push({
      x: rng() * CONFIG.worldW,
      y: rng() * CONFIG.worldH,
      r: range(rng, 0.5, 1.8),
      tw: range(rng, 0, Math.PI * 2),
      layer: rangeInt(rng, 1, 3),
    });
  }
  const nebulas = [];
  const nebCols = ['#1d2b6b', '#4c1d95', '#0f766e', '#7c2d12'];
  for (let i = 0; i < 9; i++) {
    nebulas.push({
      x: rng() * CONFIG.worldW,
      y: rng() * CONFIG.worldH,
      r: range(rng, 260, 620),
      colour: pick(rng, nebCols),
      alpha: range(rng, 0.05, 0.11),
    });
  }
  const planets = PLANETS.map((p) => ({ ...p, surveyed: false, discovered: false }));
  const sites = [];
  let siteId = 0;
  for (const slot of SITE_KINDS) {
    for (let n = 0; n < slot.weight; n++) {
      siteId += 1;
      sites.push({
        id: 'site-' + siteId,
        kind: slot.kind,
        label: slot.label + ' ' + roman(siteId),
        x: range(rng, 500, CONFIG.worldW - 400),
        y: range(rng, 350, CONFIG.worldH - 350),
        revealed: false,
        done: false,
        seed: rangeInt(rng, 1, 9999),
      });
    }
  }
  const stormCells = createStormCells(rng);
  return { stars, nebulas, planets, sites, stormCells };
}

function roman(n) {
  const table = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV'];
  return table[(n - 1) % table.length];
}

export function planetById(sector, id) {
  return sector.planets.find((p) => p.id === id);
}

export function siteById(sector, id) {
  return sector.sites.find((s) => s.id === id);
}
