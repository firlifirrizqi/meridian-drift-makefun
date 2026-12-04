// Contract board: the station's board holds four open contracts at a time.
// Accept one, fly it, get paid. The board refreshes when one is completed.
import { BeaconSurvey } from './BeaconSurvey.js';
import { DerelictSalvage } from './DerelictSalvage.js';
import { RuinDecipher } from './RuinDecipher.js';
import { IceHarvest } from './IceHarvest.js';
import { AnomalyStudy } from './AnomalyStudy.js';
import { RescueBeacon } from './RescueBeacon.js';
import { TradeRun } from './TradeRun.js';
import { StormRecon } from './StormRecon.js';
import { addLog, addToast } from '../state.js';

export const CONTRACT_TYPES = [
  BeaconSurvey, DerelictSalvage, RuinDecipher, IceHarvest,
  AnomalyStudy, RescueBeacon, TradeRun, StormRecon,
];

export function dealBoard(state) {
  const taken = new Set([
    ...state.contracts.active.map((c) => c.id),
    ...state.contracts.done.map((c) => c.id),
  ]);
  const open = CONTRACT_TYPES.filter((c) => !taken.has(c.id));
  state.contracts.board = open.slice(0, 4).map((c) => ({ ...c, accepted: false }));
}

export function acceptContract(state, id) {
  const idx = state.contracts.board.findIndex((c) => c.id === id);
  if (idx < 0) return false;
  if (state.contracts.active.length >= 3) {
    addToast(state, 'Contract slots full (3). Finish one first.');
    return false;
  }
  const contract = state.contracts.board.splice(idx, 1)[0];
  state.contracts.active.push(contract);
  addLog(state, 'Contract accepted: ' + contract.name + '.');
  return true;
}

export function checkContracts(state) {
  for (const contract of state.contracts.active.slice()) {
    if (!contract.isDone(state)) continue;
    state.contracts.active = state.contracts.active.filter((c) => c.id !== contract.id);
    state.contracts.done.push(contract);
    state.credits += contract.rewardCredits;
    state.data += contract.rewardData;
    state.stats.contractsDone += 1;
    state.stats.creditsEarned = (state.stats.creditsEarned || 0) + contract.rewardCredits;
    addLog(state, 'CONTRACT DONE — ' + contract.name + ': +' + contract.rewardCredits + ' credits, +' + contract.rewardData + ' data.');
    addToast(state, 'Contract complete: ' + contract.name, '+' + contract.rewardCredits + ' credits · +' + contract.rewardData + ' data');
    dealBoard(state);
  }
}

export function activeContractNames(state) {
  return state.contracts.active.map((c) => c.name);
}
