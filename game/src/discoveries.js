// The discovery catalogue: 24 named finds that fill the log. Seven come
// from beacon surveys, the rest from sites, scans and rover samples —
// every discovery changes what the pilot does next.
export const DISCOVERY_LIST = [
  { id: 'beacon-arunika', text: 'BEACON — Arunika charted. Dawn bands logged.' },
  { id: 'beacon-senja', text: 'BEACON — Senja charted. Storm window mapped.' },
  { id: 'beacon-kala', text: 'BEACON — Kala charted. The Signal went quiet.' },
  { id: 'beacon-samudra', text: 'BEACON — Samudra charted. Buoy holds against the swell.' },
  { id: 'beacon-bayu', text: 'BEACON — Bayu charted. Gravity well mapped for slingshots.' },
  { id: 'beacon-tirta', text: 'BEACON — Tirta charted. Ring ice assayed: fuel-grade.' },
  { id: 'beacon-lembayung', text: 'BEACON — Lembayung charted. The ruin is on the surface.' },
  { id: 'kala-signal', text: 'ANOMALY — The Kala Signal: a repeating prime-number pulse.' },
  { id: 'derelict-log', text: 'DERELICT — Log of the freighter Sinar: crew left in a hurry.' },
  { id: 'ruin-glyphs', text: 'RUIN — Glyphs that match no known script. Deciphered in part.' },
  { id: 'ruin-star-map', text: 'RUIN — A star map older than Meridian Station itself.' },
  { id: 'ice-core', text: 'ICE — Core sample: water ice, 99.2% pure. Fuel-grade.' },
  { id: 'ice-crystal', text: 'ICE — Crystal veins under the spray ring. Beautiful and burnable.' },
  { id: 'outpost-ledger', text: 'OUTPOST — A trader ledger: three lost ships, one cargo unclaimed.' },
  { id: 'ancient-beacon', text: 'BEACON — Ancient beacon, still warm. Someone built this long ago.' },
  { id: 'storm-eye', text: 'STORM — The eye of Senja: calm air inside a hurricane.' },
  { id: 'ocean-vent', text: 'OCEAN — A hydrothermal vent on Samudra, teeming with light.' },
  { id: 'wind-song', text: 'WIND — Bayu sings at 400 kph. The hull hums along.' },
  { id: 'glass-desert', text: 'DESERT — Kala glass dunes: sand fused by an old sky-fire.' },
  { id: 'violet-spore', text: 'SPORE — Violet spores over Lembayung drift like slow snow.' },
  { id: 'sample-basalt', text: 'SAMPLE — Rover basalt: iron-rich, dense, older than the Reach.' },
  { id: 'sample-glass', text: 'SAMPLE — Rover glass shard: etched with a star chart.' },
  { id: 'sample-frost', text: 'SAMPLE — Rover frost bloom: it grows toward the sun.' },
  { id: 'rescue-pod', text: 'RESCUE — Escape pod recovered. One survivor, grateful, talkative.' },
];

export function discoveryById(id) {
  return DISCOVERY_LIST.find((d) => d.id === id);
}

export function discoveryCount(state) {
  return state.discovered.length;
}
