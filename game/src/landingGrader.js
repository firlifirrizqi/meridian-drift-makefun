// Landing grader: every survey and rover landing is graded on speed,
// fuel left and hull kept. A good landing is a story the debrief tells.
export function gradeLanding(state, planet) {
  const fuelScore = state.fuel / state.fuelMax;
  const hullScore = state.hull / state.hullMax;
  const speed = Math.hypot(state.ship.vx, state.ship.vy);
  let points = 0;
  if (fuelScore > 0.5) points += 2;
  else if (fuelScore > 0.25) points += 1;
  if (hullScore > 0.8) points += 2;
  else if (hullScore > 0.5) points += 1;
  if (speed < 120) points += 1;
  const grades = ['D', 'C', 'B', 'A', 'S', 'S'];
  const grade = grades[Math.min(points, 5)];
  state.stats.landings += 1;
  return { planet: planet.name, grade, points };
}

export function gradeSurveyRun(state) {
  const fuelUsed = state.stats.fuelUsed;
  const sols = state.clock.totalSols;
  let score = 0;
  if (state.chart >= 100) score += 3;
  if (state.hull > 70) score += 1;
  if (fuelUsed < 3000) score += 1;
  if (sols <= 12) score += 1;
  if (state.discovered.length >= 20) score += 1;
  const grades = ['C', 'B', 'A', 'A', 'S', 'S', 'S', 'S'];
  return grades[Math.min(score, 7)];
}
