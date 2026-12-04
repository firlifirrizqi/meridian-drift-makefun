// DerelictSalvage — board a derelict and bring back what its crew left.
// Pays in credits; the log keeps the story.
export const DerelictSalvage = {
  id: 'derelict-salvage',
  kind: 'DerelictSalvage',
  name: 'Derelict Salvage',
  brief: 'Salvage any derelict (scan to reveal, press E nearby).',
  rewardCredits: 150,
  rewardData: 60,
  isDone(state) {
    return state.sector.sites.some((s) => s.kind === 'derelict' && s.done);
  },
};
