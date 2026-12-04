// BeaconSurvey — survey any beacon world. The bread of the chart: fly
// there, hold E, bring the beacon home on the map.
export const BeaconSurvey = {
  id: 'beacon-survey',
  kind: 'BeaconSurvey',
  name: 'Beacon Survey',
  brief: 'Survey any beacon world (press E in orbit).',
  rewardCredits: 90,
  rewardData: 120,
  isDone(state) {
    return state.sector.planets.some((p) => p.surveyed);
  },
};
