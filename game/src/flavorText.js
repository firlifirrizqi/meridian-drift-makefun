// Flavour lines for the log: short, in-fiction sentences that make each
// find feel like a place, not a checklist item.
export const FLAVOR = {
  surveyStart: [
    'Survey array warming up…',
    'Beacon lock in progress…',
    'Charting beacon — hold position…',
  ],
  surveyDone: [
    'Beacon locked. The chart grows.',
    'Survey complete. One more light on the map.',
  ],
  iceMined: [
    'Ice cracked open — tanks drinking.',
    'Drill bites. Fuel-grade ice aboard.',
  ],
  anomaly: [
    'The anomaly hums at a frequency the ship likes.',
    'Readings spike, then settle into a pattern.',
  ],
  derelict: [
    'Hull groans in the dark. Someone left the lights on.',
    'Salvage crew would weep. We take what the contract pays for.',
  ],
  ruin: [
    'The glyphs rearrange when no one looks. Noted.',
    'Old stone, older stars. The ruin keeps its secrets politely.',
  ],
  trade: [
    'Trader waves you in. Prices fair, stories free.',
    'Cargo swapped, gossip gathered. The Reach talks.',
  ],
};

export function flavorLine(rng, group) {
  const lines = FLAVOR[group] || ['Noted.'];
  return lines[Math.floor(rng() * lines.length)];
}
