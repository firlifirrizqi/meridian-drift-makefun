// Survey data: the currency of the chart. Earned by surveying, scanning
// and studying; spent on the distress beacon and sold for credits.
export function earnData(state, amount, reason) {
  state.data += amount;
  return state.data;
}

export function spendData(state, amount) {
  if (state.data < amount) return false;
  state.data -= amount;
  return true;
}

export function dataLevel(state) {
  if (state.data >= 2000) return 'rich';
  if (state.data >= 800) return 'steady';
  return 'thin';
}
