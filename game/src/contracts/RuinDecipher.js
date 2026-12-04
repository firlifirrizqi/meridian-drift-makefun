// RuinDecipher — read the glyphs. The oldest writing in the Reach pays
// the best data of any single contract.
export const RuinDecipher = {
  id: 'ruin-decipher',
  kind: 'RuinDecipher',
  name: 'Ruin Decipher',
  brief: 'Decipher any alien ruin (scan to reveal, press E nearby).',
  rewardCredits: 60,
  rewardData: 240,
  isDone(state) {
    return state.sector.sites.some((s) => s.kind === 'ruin' && s.done);
  },
};
