// AnomalyStudy — study the Kala Signal or any anomaly. The science pays
// data; the pattern it hides may pay more.
export const AnomalyStudy = {
  id: 'anomaly-study',
  kind: 'AnomalyStudy',
  name: 'Anomaly Study',
  brief: 'Study any anomaly (scan to reveal, press E nearby).',
  rewardCredits: 70,
  rewardData: 200,
  isDone(state) {
    return state.sector.sites.some((s) => s.kind === 'anomaly' && s.done);
  },
};
