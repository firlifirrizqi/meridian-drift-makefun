// Master renderer: picks what the screen shows — title, sector, surface,
// station, debrief or game over — and layers the HUD over the play screens.
import { CONFIG } from './config.js';
import { drawStarfield } from './starfield.js';
import { drawNebula } from './nebula.js';
import { drawPlanet } from './planetRenderer.js';
import { drawShip } from './shipRenderer.js';
import { drawParticles } from './particles.js';
import { drawRouteLine } from './routeLine.js';
import { drawLabels } from './labels.js';
import { drawGalefront } from './galefront.js';
import { drawScanPulse } from './scanSystem.js';
import { drawStation, } from './tradeStation.js';
import { drawHud } from './hud.js';
import { drawDiscoveryLog } from './discoveryLog.js';
import { drawBanner, drawToasts } from './notifications.js';
import { drawTooltip, hoverTarget } from './tooltip.js';
import { drawTitle } from './titleScreen.js';
import { drawSurface } from './surfaceRenderer.js';
import { drawStationScreen } from './stationScreen.js';
import { drawDebrief } from './debrief.js';
import { drawGameOver } from './gameOver.js';
import { drawPause } from './pauseMenu.js';
import { drawSurveyProgress } from './surveyProgress.js';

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
  for (const planet of state.sector.planets) drawPlanet(ctx, planet, cam, time);
  drawStation(ctx, state, cam, time);
  drawSectorSites(ctx, state, cam, time);
  drawRouteLine(ctx, state, cam);
  drawScanPulse(ctx, state, cam);
  drawShip(ctx, state.ship, cam, time);
  drawParticles(ctx, state, cam);
  drawLabels(ctx, state, cam);
  drawSurveyProgress(ctx, state);
  drawHud(ctx, state);
  drawDiscoveryLog(ctx, state);
  drawBanner(ctx, state);
  drawToasts(ctx, state);
  const hover = state.screen === 'sector' ? hoverTarget(state, cam) : null;
  drawTooltip(ctx, state, hover);
}

function drawSectorSites(ctx, state, cam, time) {
  for (const site of state.sector.sites) {
    if (!site.revealed) continue;
    const sx = site.x - cam.x + 640;
    const sy = site.y - cam.y + 360;
    if (sx < -40 || sx > 1320 || sy < -40 || sy > 760) continue;
    const pulse = 0.6 + 0.4 * Math.sin(time * 3 + site.seed);
    ctx.save();
    ctx.strokeStyle = site.done ? 'rgba(94, 234, 212, 0.6)' : 'rgba(251, 191, 36,' + pulse + ')';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (site.kind === 'anomaly') {
      ctx.arc(sx, sy, 12 + pulse * 5, 0, Math.PI * 2);
    } else if (site.kind === 'ice') {
      ctx.rect(sx - 10, sy - 10, 20, 20);
    } else {
      ctx.moveTo(sx, sy - 12);
      ctx.lineTo(sx + 12, sy);
      ctx.lineTo(sx, sy + 12);
      ctx.lineTo(sx - 12, sy);
      ctx.closePath();
    }
    ctx.stroke();
    ctx.fillStyle = site.done ? '#5eead4' : '#fbbf24';
    ctx.beginPath();
    ctx.arc(sx, sy, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawSurfaceObjective(ctx, state) {
  ctx.fillStyle = 'rgba(6, 18, 34, 0.82)';
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.35)';
  ctx.beginPath();
  ctx.roundRect(16, 76, 600, 30, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('▸ ROVER — samples ' + state.rover.samples + '/3  ·  A/D drive  ·  [E] return to orbit', 28, 95);
}
