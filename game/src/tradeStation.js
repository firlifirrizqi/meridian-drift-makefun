// Trade station: dock at Meridian Station to refuel, repair, restock and
// trade survey data for credits. The station is home base — and the finish line.
import { CONFIG } from './config.js';
import { addLog, addToast } from './state.js';
import { repairHull } from './damageModel.js';

export function refuelCost(state) {
  const missing = state.fuelMax - state.fuel;
  return Math.ceil(missing * 0.12);
}

export function repairCost(state) {
  const missing = state.hullMax - state.hull;
  return Math.ceil(missing * 1.5);
}

export function buyFuel(state) {
  const cost = refuelCost(state);
  if (cost <= 0) return false;
  if (state.credits < cost) {
    addToast(state, 'Not enough credits to refuel.');
    return false;
  }
  state.credits -= cost;
  state.fuel = state.fuelMax;
  addLog(state, 'Refuelled at Meridian Station (-' + cost + ' credits). Tanks full.');
  return true;
}

export function buyRepair(state) {
  const cost = repairCost(state);
  if (cost <= 0) return false;
  if (state.credits < cost) {
    addToast(state, 'Not enough credits for repairs.');
    return false;
  }
  state.credits -= cost;
  repairHull(state, state.hullMax);
  addLog(state, 'Hull repaired at Meridian Station (-' + cost + ' credits).');
  return true;
}

export function buySupplies(state) {
  const cost = 40;
  if (state.supplies >= CONFIG.suppliesMax) return false;
  if (state.credits < cost) {
    addToast(state, 'Not enough credits for supplies.');
    return false;
  }
  state.credits -= cost;
  state.supplies = CONFIG.suppliesMax;
  addLog(state, 'Supplies restocked (-40 credits).');
  return true;
}

export function sellData(state) {
  if (state.data < 100) {
    addToast(state, 'Need at least 100 survey data to sell.');
    return false;
  }
  const sold = Math.floor(state.data / 100) * 100;
  state.data -= sold;
  state.credits += Math.floor(sold / 2);
  addLog(state, 'Sold ' + sold + ' survey data for ' + Math.floor(sold / 2) + ' credits.');
  return true;
}

export function drawStation(ctx, state, cam, time) {
  const sx = CONFIG.station.x - cam.x + 640;
  const sy = CONFIG.station.y - cam.y + 360;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(Math.sin(time * 0.4) * 0.05);
  ctx.fillStyle = '#164e63';
  ctx.fillRect(-46, -10, 92, 20);
  ctx.fillStyle = '#0e7490';
  ctx.fillRect(-30, -26, 60, 52);
  ctx.fillStyle = '#e0f2fe';
  ctx.fillRect(-22, -18, 44, 8);
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 58, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
