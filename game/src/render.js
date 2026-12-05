// Master renderer: picks what the screen shows — title, sector, surface,
// station, debrief or game over — and layers the HUD over the play screens.
import { CONFIG } from './config.js';
import { drawStarfield } from './starfield.js';
import { drawNebula } from './nebula.js';
import { drawPlanet } from './planetRenderer.js';
import { drawShip } from './shipRenderer.js';
import { drawParticles } from './particles.js';
import { drawRouteLine } from './routeLine.js';
import { drawWaypointChain } from './waypointChain.js';
import { drawWindArrows } from './windPush.js';
import { drawLabels } from './labels.js';
import { drawGalefront } from './galefront.js';
import { drawStormFront, drawStormFrontTag } from './stormFront.js';
import { drawStormCells } from './stormCells.js';
import { drawHullFrost } from './icingModel.js';
import { drawScanPulse } from './scanSystem.js';
import { drawStation, } from './tradeStation.js';
import { drawSectorSites } from './sectorSites.js';
import { drawHud } from './hud.js';
import { drawDiscoveryLog } from './discoveryLog.js';
import { drawBanner, drawToasts } from './notifications.js';
import { drawTooltip, hoverTarget } from './tooltip.js';
import { drawTitle } from './titleScreen.js';
import { drawSurface } from './surfaceRenderer.js';
import { drawSurfaceObjective } from './surfaceObjective.js';
import { drawStationScreen } from './stationScreen.js';
import { drawDebrief } from './debrief.js';
import { drawGameOver } from './gameOver.js';
import { drawPause } from './pauseMenu.js';
import { drawSurveyProgress } from './surveyProgress.js';
import { drawTurnaroundStrip } from './turnaroundStrip.js';

export function render(ctx, state, time) {
  if (state.screen === 'title') { drawTitle(ctx, state, time); return; }
  if (state.screen === 'debrief') { drawDebrief(ctx, state); return; }
  if (state.screen === 'gameover') { drawGameOver(ctx, state); return; }
  if (state.screen === 'surface') {
    drawSurface(ctx, state, time);
    drawHud(ctx, state);
    drawDiscoveryLog(ctx, state);
    drawSurfaceObjective(ctx, state);
    drawBanner(ctx, state);
    drawToasts(ctx, state);
    if (state.paused) drawPause(ctx, state);
    return;
  }
  const cam = cameraFor(state);
  drawSector(ctx, state, cam, time);
  if (state.screen === 'station') drawStationScreen(ctx, state);
  if (state.paused) drawPause(ctx, state);
}

export function cameraFor(state) {
  const x = Math.max(640, Math.min(CONFIG.worldW - 640, state.ship.x));
  const y = Math.max(360, Math.min(CONFIG.worldH - 360, state.ship.y));
  return { x, y };
}

function drawSector(ctx, state, cam, time) {
  ctx.fillStyle = '#04060f';
  ctx.fillRect(0, 0, 1280, 720);
  drawNebula(ctx, state.sector, cam);
  drawStarfield(ctx, state.sector, cam, time);
  drawGalefront(ctx, state, cam, time);
  drawStormFront(ctx, state, cam, time);
  drawStormCells(ctx, state, cam, time);
  for (const planet of state.sector.planets) drawPlanet(ctx, planet, cam, time);
  drawStation(ctx, state, cam, time);
  drawSectorSites(ctx, state, cam, time);
  drawRouteLine(ctx, state, cam);
  drawWaypointChain(ctx, state, cam);
  drawWindArrows(ctx, state, cam);
  drawScanPulse(ctx, state, cam);
  drawShip(ctx, state.ship, cam, time);
  drawHullFrost(ctx, state.ship.x - cam.x + 640, state.ship.y - cam.y + 360, state.icing || 0);
  drawParticles(ctx, state, cam);
  drawLabels(ctx, state, cam);
  drawStormFrontTag(ctx, state, cam);
  drawSurveyProgress(ctx, state);
  drawHud(ctx, state);
  drawDiscoveryLog(ctx, state);
  drawTurnaroundStrip(ctx, state);
  drawBanner(ctx, state);
  drawToasts(ctx, state);
  const hover = state.screen === 'sector' ? hoverTarget(state, cam) : null;
  drawTooltip(ctx, state, hover);
}
