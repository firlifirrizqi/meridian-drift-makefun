// Fuel planner: before any route, the cost in fuel and the margin left
// after it. Bingo fuel is the line — cross it and the route is a gamble.
import { CONFIG } from './config.js';

export function routeCost(state, tx, ty) {
  const dist = Math.hypot(tx - state.ship.x, ty - state.ship.y);
  const cost = dist * CONFIG.fuelPerKm / 10;
  const reserve = 60;
  return {
    distance: Math.round(dist),
    cost: Math.round(cost),
    margin: Math.round(state.fuel - cost - reserve),
    reserve,
    affordable: state.fuel - cost > reserve,
    bingo: state.fuel - cost <= reserve,
  };
}

export function waypointPlan(state) {
  if (!state.waypoint) return null;
  return routeCost(state, state.waypoint.x, state.waypoint.y);
}

export function fuelPercent(state) {
  return Math.round((state.fuel / state.fuelMax) * 100);
}

export function bingoFuel(state) {
  return state.fuel < 120;
}
