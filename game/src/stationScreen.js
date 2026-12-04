// Station screen: the contract board, the refit shop and the trade desk,
// drawn over the sector. Click a row to accept or buy; Esc or E to undock.
import { CONFIG } from './config.js';
import { refuelCost, repairCost } from './tradeStation.js';
import { availableRefits } from './refitShop.js';

export function drawStationScreen(ctx, state) {
  ctx.fillStyle = 'rgba(4, 6, 15, 0.78)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 30px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('MERIDIAN STATION', 640, 70);
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '14px monospace';
  ctx.fillText('Fuel ' + Math.round(state.fuel) + '/' + state.fuelMax + '  ·  Hull ' + Math.round(state.hull) + '%  ·  Credits ' + state.credits + '  ·  Data ' + state.data, 640, 96);
  drawStationColumn(ctx, state, 60, 'CONTRACT BOARD', 'contracts');
  drawStationColumn(ctx, state, 470, 'REFIT SHOP', 'refits');
  drawStationColumn(ctx, state, 880, 'TRADE DESK', 'trade');
  ctx.fillStyle = '#7fa8a0';
  ctx.font = '13px monospace';
  ctx.fillText('Click a row to accept / buy  ·  [E] or [Esc] undock  ·  [1/2/3] switch tab', 640, 690);
  void CONFIG;
}

function drawStationColumn(ctx, state, x, title, kind) {
  ctx.fillStyle = 'rgba(6, 18, 34, 0.9)';
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.35)';
  ctx.beginPath();
  ctx.roundRect(x, 120, 340, 520, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(title, x + 16, 148);
  if (kind === 'contracts') drawContracts(ctx, state, x);
  if (kind === 'refits') drawRefits(ctx, state, x);
  if (kind === 'trade') drawTrade(ctx, state, x);
}

function drawContracts(ctx, state, x) {
  ctx.font = '12px monospace';
  let y = 176;
  for (const c of state.contracts.board) {
    ctx.fillStyle = '#d9f7ef';
    ctx.fillText('○ ' + c.name, x + 16, y);
    ctx.fillStyle = '#7fa8a0';
    ctx.fillText('+' + c.rewardCredits + ' cr · +' + c.rewardData + ' data', x + 16, y + 16);
    wrapSmall(ctx, c.brief, x + 16, y + 34, 308);
    y += 78;
  }
  if (state.contracts.active.length) {
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('ACTIVE:', x + 16, y + 8);
    y += 28;
    for (const c of state.contracts.active) {
      ctx.fillStyle = '#d9f7ef';
      ctx.fillText('▸ ' + c.name, x + 16, y);
      y += 20;
    }
  }
  if (!state.contracts.board.length && !state.contracts.active.length) {
    ctx.fillStyle = '#7fa8a0';
    ctx.fillText('Board clear — all contracts done.', x + 16, y);
  }
}

function drawRefits(ctx, state, x) {
  ctx.font = '12px monospace';
  let y = 176;
  for (const r of availableRefits(state)) {
    ctx.fillStyle = '#d9f7ef';
    ctx.fillText('○ ' + r.name + ' — ' + r.cost + ' cr', x + 16, y);
    ctx.fillStyle = '#7fa8a0';
    wrapSmall(ctx, r.desc, x + 16, y + 16, 308);
    y += 52;
  }
  if (!availableRefits(state).length) {
    ctx.fillStyle = '#7fa8a0';
    ctx.fillText('All refits installed.', x + 16, y);
  }
  if (state.refits.owned.length) {
    ctx.fillStyle = '#5eead4';
    ctx.fillText('INSTALLED: ' + state.refits.owned.join(', '), x + 16, y + 20);
  }
}

function drawTrade(ctx, state, x) {
  ctx.font = '12px monospace';
  const rows = [
    ['Refuel to full', refuelCost(state) + ' cr', 'fuel'],
    ['Repair hull to full', repairCost(state) + ' cr', 'repair'],
    ['Restock supplies', '40 cr', 'supplies'],
    ['Sell 100 survey data', '+50 cr', 'sell'],
  ];
  let y = 176;
  for (const [label, price, id] of rows) {
    ctx.fillStyle = '#d9f7ef';
    ctx.fillText('○ ' + label, x + 16, y);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(price, x + 16, y + 16);
    y += 52;
    void id;
  }
  ctx.fillStyle = '#7fa8a0';
  ctx.fillText('Click a row to buy. Fuel and', x + 16, y + 12);
  ctx.fillText('repairs are priced on what', x + 16, y + 30);
  ctx.fillText('is missing — never overpay.', x + 16, y + 48);
}

function wrapSmall(ctx, text, x, y, maxWidth) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += 14;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}
