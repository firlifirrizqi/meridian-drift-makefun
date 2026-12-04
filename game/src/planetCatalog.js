// Registry of the seven beacon worlds. Each planet file owns one world;
// this file only gathers them in survey order.
import { ARUNIKA } from './planets/arunika.js';
import { SENJA } from './planets/senja.js';
import { KALA } from './planets/kala.js';
import { SAMUDRA } from './planets/samudra.js';
import { BAYU } from './planets/bayu.js';
import { TIRTA } from './planets/tirta.js';
import { LEMBAYUNG } from './planets/lembayung.js';

export const PLANETS = [ARUNIKA, SENJA, KALA, SAMUDRA, BAYU, TIRTA, LEMBAYUNG];

export function beaconWorlds(planets) {
  return planets.filter((p) => p.beacon);
}

export function surveyedCount(planets) {
  return planets.filter((p) => p.surveyed).length;
}
