// Save: the best chart is kept between runs. Storage is wrapped in
// try/catch — the hosted site forbids cookies and storage may be absent,
// so a failure must never break the game.
const KEY = 'meridian-drift-best';

export function loadBest() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed.chart !== 'number') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveBest(state) {
  try {
    const best = loadBest();
    const record = {
      chart: state.chart,
      discoveries: state.discovered.length,
      grade: state.grade,
      sols: state.clock.totalSols,
    };
    if (!best || record.chart > best.chart) {
      window.localStorage.setItem(KEY, JSON.stringify(record));
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
