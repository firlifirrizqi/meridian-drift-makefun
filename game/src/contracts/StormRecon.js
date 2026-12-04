// StormRecon — fly through Senja's storm bands and live. Recon pays for
// nerve: the storm writes the report on your hull.
export const StormRecon = {
  id: 'storm-recon',
  kind: 'StormRecon',
  name: 'Storm Recon',
  brief: 'Scan Senja from inside its storm bands, then return with hull above 50%.',
  rewardCredits: 130,
  rewardData: 160,
  isDone(state) {
    return state.stats.stormScans >= 1 && state.hull > 50;
  },
};
