// Surface renderer: the rover's view — sky, a ringed giant overhead,
// mesas and a broken ruin arch, dunes, dust, named sample markers and the
// rover itself with its headlight on and its tracks behind it. Each layer
// is one file; this file only composes them in depth order.
import { drawSurfaceSky } from './surfaceSky.js';
import { drawSurfacePlanet } from './surfacePlanet.js';
import { drawSurfaceRuins } from './surfaceRuins.js';
import { drawSurfaceDust, drawRoverTracks } from './surfaceDust.js';
import { drawSurfaceSamples } from './surfaceSamples.js';
import { drawSurfaceRover } from './surfaceRover.js';

export function drawSurface(ctx, state, time) {
  const planet = state.sector.planets.find((p) => p.id === state.rover.planetId)
    || state.sector.planets[0];
  drawSurfaceSky(ctx, planet, time);
  drawSurfacePlanet(ctx, time);
  drawSurfaceRuins(ctx, planet);
  drawSurfaceGround(ctx, planet, time);
  drawRoverTracks(ctx, state);
  drawSurfaceDust(ctx, state, time);
  drawSurfaceSamples(ctx, state, time);
  drawSurfaceRover(ctx, state, time);
}

function drawSurfaceGround(ctx, planet, time) {
  ctx.fillStyle = planet.palette[2];
  ctx.beginPath();
  ctx.moveTo(0, 560);
  for (let x = 0; x <= 1280; x += 80) {
    ctx.lineTo(x, 560 + Math.sin(x * 0.01 + time * 0.05) * 8);
  }
  ctx.lineTo(1280, 720);
  ctx.lineTo(0, 720);
  ctx.closePath();
  ctx.fill();
  // Foreground pebbles, two tones so the ground has texture, not flat fill.
  ctx.fillStyle = planet.palette[0];
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 12; i++) {
    const x = (i * 173 + 90) % 1280;
    const y = 590 + ((i * 61) % 80);
    ctx.beginPath();
    ctx.arc(x, y, 4 + (i % 3) * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = planet.palette[3];
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 8; i++) {
    const x = (i * 251 + 200) % 1280;
    const y = 640 + ((i * 47) % 60);
    ctx.beginPath();
    ctx.arc(x, y, 2 + (i % 2) * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
