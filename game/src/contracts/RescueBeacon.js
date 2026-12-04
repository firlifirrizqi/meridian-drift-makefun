// RescueBeacon — an escape pod is drifting somewhere in the Reach. Find
// it, bring the survivor home, and the station remembers.
export const RescueBeacon = {
  id: 'rescue-beacon',
  kind: 'RescueBeacon',
  name: 'Rescue Beacon',
  brief: 'Recover an escape pod: survey 3 beacon worlds to triangulate it.',
  rewardCredits: 200,
  rewardData: 100,
  isDone(state) {
    return state.sector.planets.filter((p) => p.surveyed).length >= 3;
  },
};
