// TradeRun — sell 300 survey data at the station. Data is worth more
// moved than hoarded.
export const TradeRun = {
  id: 'trade-run',
  kind: 'TradeRun',
  name: 'Trade Run',
  brief: 'Earn 300 credits from selling survey data at the station.',
  rewardCredits: 120,
  rewardData: 0,
  isDone(state) {
    return state.stats.creditsEarned >= 300;
  },
};
