// IceHarvest — mine 300 units of ring ice. Fuel is freedom in the Reach,
// and this contract pays to stock it.
export const IceHarvest = {
  id: 'ice-harvest',
  kind: 'IceHarvest',
  name: 'Ice Harvest',
  brief: 'Mine 300 fuel from ice deposits (hold E at an ice site).',
  rewardCredits: 110,
  rewardData: 80,
  isDone(state) {
    return state.stats.iceMined >= 300;
  },
};
