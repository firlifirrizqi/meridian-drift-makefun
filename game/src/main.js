// MERIDIAN DRIFT — Chart the Veiled Reach. Boot, game loop and all the
// wiring: input, flight, scan, survey, station, rover, win and lose.
// A survey skiff, 7 beacon worlds, 8 contract types, 6 refits,
// 24 discoveries — fuel-planner route calls across a living sector with
// drifting storm cells, wind push, hull icing and storm-recon pay.
import { CONFIG } from './config.js';
import { createState, addLog, addToast, showBanner } from './state.js';
import { createInput, consumeClick, consumeKey } from './input.js';
import { createAudio } from './audio.js';
import { render, cameraFor } from './render.js';
import { advanceClock } from './timeSystem.js';
import { integrateShip, applyDamping, faceVelocity, shipSpeed } from './flightModel.js';
import { applyKeyboardThrust } from './thrustControl.js';
import { applyGravity, slingshotActive } from './gravity.js';
import { updateAutopilot } from './autopilot.js';
import { setWaypoint, nearestPlanetAt, stationAt } from './waypoint.js';
import { fireScan, updateScan } from './scanSystem.js';
import { spawnThrustParticles, updateParticles } from './particles.js';
import { nearestInteractable } from './collision.js';
import { applyHullDamage, stormDamage, galeDamage } from './damageModel.js';
import { chartFromProgress, chartComplete } from './chartProgress.js';
import { checkContracts } from './contracts/contractBoard.js';
import { acceptContract } from './contracts/contractBoard.js';
import { buyRefit, availableRefits } from './refitShop.js';
import { buyFuel, buyRepair, buySupplies, sellData } from './tradeStation.js';
import { salvageDerelict } from './derelict.js';
import { decipherRuin } from './ruins.js';
import { studyAnomaly } from './anomaly.js';
import { mineIce, iceDepositNear, finishIceSite } from './iceMining.js';
import { deployRover, updateRover, returnToOrbit } from './roverMode.js';
import { gradeLanding } from './landingGrader.js';
import { triggerWin } from './winScreen.js';
import { startGame, restartGame, openStation, closeStation, endRun } from './screens.js';
import { updateNotifications } from './notifications.js';
import { stageShot } from './shots.js';
import { addDiscovery } from './state.js';
import { updateStormCells } from './stormCells.js';
import { applyWindPush } from './windPush.js';
import { updateIcing } from './icingModel.js';
import { payStormRecon } from './stormReconPayoff.js';
import { makeTurnaround, updateTurnaround } from './turnaroundStrip.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || '20261204');
const shotName = params.get('shot');
const audio = createAudio();
const input = createInput(canvas);

const game = { state: createState(seed) };
window.__meridian = game;
let state = game.state;
if (shotName) {
  stageShot(state, shotName);
  state.screen = state.screen || 'sector';
}

let lastTime = performance.now();
let elapsed = 0;
let framesRendered = 0;
let saved = false;

function screenToWorld(sx, sy) {
  const cam = cameraFor(state);
  return { x: sx + cam.x - 640, y: sy + cam.y - 360 };
}

function handleClick(x, y) {
  if (state.screen === 'station') {
    handleStationClickRow(x, y);
    return;
  }
  if (state.screen !== 'sector') return;
  const world = screenToWorld(x, y);
  const planet = nearestPlanetAt(state, world.x, world.y);
  if (planet) {
    setWaypoint(state, planet.x, planet.y);
    addToast(state, 'Waypoint set: ' + planet.name);
    return;
  }
  if (stationAt(state, world.x, world.y)) {
    setWaypoint(state, CONFIG.station.x, CONFIG.station.y);
    addToast(state, 'Waypoint set: Meridian Station');
    return;
  }
  setWaypoint(state, world.x, world.y);
}

function handleStationClickRow(x, y) {
  if (y < 176 || y > 640) return;
  if (x >= 60 && x < 400) {
    const idx = Math.floor((y - 176) / 78);
    const contract = state.contracts.board[idx];
    if (contract && acceptContract(state, contract.id)) audio.click();
    return;
  }
  if (x >= 470 && x < 810) {
    const idx = Math.floor((y - 176) / 52);
    const refit = availableRefits(state)[idx];
    if (refit && buyRefit(state, refit.id)) audio.dock();
    return;
  }
  if (x >= 880 && x < 1220) {
    const idx = Math.floor((y - 176) / 52);
    const actions = [() => buyFuel(state), () => buyRepair(state), () => buySupplies(state), () => sellData(state)];
    if (actions[idx] && actions[idx]()) audio.dock();
  }
}

function startSurvey(planet) {
  state.survey = { planet, t: 0, duration: CONFIG.surveyTime };
  addLog(state, 'Surveying ' + planet.name + ' — hold position…');
}

function completeSurvey(planet) {
  state.survey = null;
  planet.surveyed = true;
  planet.discovered = true;
  state.stats.surveys += 1;
  const landing = gradeLanding(state, planet);
  state.turnaround = makeTurnaround(state, landing);
  addDiscovery(state, 'beacon-' + planet.id, 'BEACON — ' + planet.name + ' charted. ' + planet.surveyText);
  showBanner(state, 'BEACON CHARTED — ' + planet.name.toUpperCase(), 'Landing grade ' + landing.grade + ' · Chart ' + chartFromProgress(state) + '%');
  audio.discovery();
  checkContracts(state);
}

function interact() {
  const target = nearestInteractable(state);
  if (!target) return;
  if (target.type === 'station') {
    if (chartComplete(state)) {
      triggerWin(state);
      audio.win();
      endRun(state);
      saved = true;
    } else {
      openStation(state);
      audio.dock();
    }
    return;
  }
  if (target.type === 'planet') {
    const planet = target.target;
    if (planet.surveyed) {
      addToast(state, planet.name + ' already charted — [Q] deploys the rover.');
      return;
    }
    startSurvey(planet);
    return;
  }
  const site = target.target;
  if (site.kind === 'derelict') { salvageDerelict(state, site); audio.discovery(); }
  else if (site.kind === 'ruin') { decipherRuin(state, site); audio.discovery(); }
  else if (site.kind === 'anomaly') { studyAnomaly(state, site); audio.discovery(); }
  else if (site.kind === 'ice') { addToast(state, 'Hold E at the ice to mine fuel.'); }
  else if (site.kind === 'outpost') {
    site.done = true;
    state.credits += 80;
    addDiscovery(state, 'outpost-ledger', 'OUTPOST — A trader ledger: three lost ships, one cargo unclaimed.');
    addLog(state, 'Traded at ' + site.label + ': +80 credits.');
    audio.dock();
  } else if (site.kind === 'beacon') {
    site.done = true;
    state.data += 150;
    addDiscovery(state, 'ancient-beacon', 'BEACON — Ancient beacon, still warm. Someone built this long ago.');
    addLog(state, 'Ancient beacon logged: +150 survey data.');
    audio.discovery();
  }
  checkContracts(state);
}

function distressBeacon() {
  if (state.fuel > 80 || state.data < CONFIG.distressCost) {
    addToast(state, 'Distress needs fuel under 80 and 400 survey data.');
    return;
  }
  state.data -= CONFIG.distressCost;
  state.fuel = Math.min(state.fuelMax, state.fuel + CONFIG.distressFuel);
  addLog(state, 'DISTRESS BEACON — a tender drops fuel. -400 data, +' + CONFIG.distressFuel + ' fuel.');
  addToast(state, 'Distress beacon answered', '+' + CONFIG.distressFuel + ' fuel');
  audio.alarm();
}

function update(dt) {
  if (state.screen === 'surface') {
    updateRover(state, input.keys, dt);
    updateNotifications(state, dt);
    return;
  }
  if (state.screen !== 'sector') return;
  advanceClock(state.clock, dt, state);
  if (state.screen !== 'sector') return;
  const keys = input.keys;
  if (keys.has('KeyE')) {
    const ice = iceDepositNear(state);
    if (ice) {
      const rate = state.drillBonus ? 2 : 1;
      mineIce(state, dt * rate);
      if (state.fuel >= state.fuelMax) finishIceSite(state, ice);
    }
  }
  applyKeyboardThrust(state, keys, dt);
  updateAutopilot(state, dt);
  applyGravity(state, dt);
  const sling = slingshotActive(state);
  if (sling && state.slingshotBonus) {
    state.ship.vx *= 1 + 0.35 * dt;
    state.ship.vy *= 1 + 0.35 * dt;
  }
  applyWindPush(state, dt);
  integrateShip(state.ship, dt);
  applyDamping(state.ship, dt);
  faceVelocity(state.ship);
  state.stats.distance += shipSpeed(state.ship) * dt;
  spawnThrustParticles(state, dt);
  updateParticles(state, dt);
  if (state.scanCooldown > 0) state.scanCooldown -= dt;
  updateScan(state, dt);
  updateStormCells(state.sector, dt);
  updateIcing(state, dt);
  stormDamage(state, dt);
  galeDamage(state, dt);
  if (state.survey) {
    const planet = state.survey.planet;
    const d = Math.hypot(planet.x - state.ship.x, planet.y - state.ship.y) - planet.radius;
    if (d > 220) {
      state.survey = null;
      addLog(state, 'Survey interrupted — out of range.');
    } else {
      state.survey.t += dt;
      if (state.survey.t >= state.survey.duration) completeSurvey(planet);
    }
  }
  state.chart = chartFromProgress(state);
  state.interactTarget = nearestInteractable(state);
  checkContracts(state);
  updateNotifications(state, dt);
  updateTurnaround(state, dt);
  if (state.screen === 'gameover' && !saved) {
    endRun(state);
    saved = true;
  }
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  elapsed += dt;
  if (!shotName && !state.paused) update(dt);
  if (shotName) elapsed += dt;
  render(ctx, state, elapsed);
  framesRendered += 1;
  if (shotName && framesRendered === 3) {
    window.__shotReady = true;
  }
  if (!shotName) {
    const click = consumeClick(input.mouse);
    if (click) handleClick(click.x, click.y);
    if (consumeKey(input.keys, 'Enter') && state.screen === 'title') { startGame(state); audio.ensure(); }
    if (consumeKey(input.keys, 'Space') && state.screen === 'sector') {
      if (fireScan(state)) {
        audio.scan();
        // A scan fired inside storm weather pays the recon: +160 data and
        // a storm window counted toward the Storm Recon contract.
        payStormRecon(state);
      }
    }
    if (consumeKey(input.keys, 'KeyE')) {
      if (state.screen === 'sector') interact();
      else if (state.screen === 'surface') returnToOrbit(state);
      else if (state.screen === 'station') closeStation(state);
    }
    if (consumeKey(input.keys, 'KeyQ') && state.screen === 'sector') {
      const target = nearestInteractable(state);
      if (target && target.type === 'planet') {
        deployRover(state, target.target);
        audio.dock();
      } else {
        addToast(state, 'Fly close to a planet to deploy the rover.');
      }
    }
    if (consumeKey(input.keys, 'KeyB') && state.screen === 'sector') distressBeacon();
    if (consumeKey(input.keys, 'KeyP') && (state.screen === 'sector' || state.screen === 'surface')) {
      state.paused = !state.paused;
    }
    if (consumeKey(input.keys, 'KeyM')) state.muted = !state.muted;
    if (consumeKey(input.keys, 'Escape') && state.screen === 'station') closeStation(state);
    if (consumeKey(input.keys, 'KeyR') && (state.screen === 'debrief' || state.screen === 'gameover')) {
      restartGame(game);
      state = game.state;
      saved = false;
    }
  }
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
