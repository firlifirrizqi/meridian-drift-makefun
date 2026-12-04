// Refit catalogue: six upgrades bought at the station. Each one changes
// the next route — bigger tanks, longer scans, a drill, a slingshot assist.
export const REFITS = [
  {
    id: 'tank', name: 'Extended Tanks', cost: 220,
    desc: 'Fuel capacity +400. Longer legs between stations.',
    apply(state) { state.fuelMax += 400; },
  },
  {
    id: 'scanner', name: 'Long-Range Scanner', cost: 260,
    desc: 'Scan range +260 and cooldown -2s. See further, sooner.',
    apply(state) { state.scanBonus = (state.scanBonus || 0) + 260; },
  },
  {
    id: 'plating', name: 'Hull Plating', cost: 200,
    desc: 'Hull max +30 and repaired to full on install.',
    apply(state) { state.hullMax += 30; state.hull = state.hullMax; },
  },
  {
    id: 'drill', name: 'Ice-Mining Drill', cost: 180,
    desc: 'Ice mining twice as fast. The drill pays for itself.',
    apply(state) { state.drillBonus = true; },
  },
  {
    id: 'slingshot', name: 'Slingshot Assist', cost: 240,
    desc: 'Gravity assists give +35% speed. Free fuel from planets.',
    apply(state) { state.slingshotBonus = true; },
  },
  {
    id: 'autopilot', name: 'Autopilot Mk II', cost: 160,
    desc: 'Cruise burn -40%. The autopilot sips fuel.',
    apply(state) { state.autopilotBonus = true; },
  },
];

export function refitById(id) {
  return REFITS.find((r) => r.id === id);
}

export function ownedRefit(state, id) {
  return state.refits.owned.includes(id);
}
