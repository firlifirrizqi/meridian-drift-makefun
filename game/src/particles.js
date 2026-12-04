// Thrust and scan particles: short-lived sparks that make the burn and the
// scan pulse feel physical instead of drawn-on.
export function spawnThrustParticles(state, dt) {
  const ship = state.ship;
  if (!ship.thrusting) return;
  for (let i = 0; i < 2; i++) {
    state.particles.push({
      x: ship.x - Math.cos(ship.angle) * 16,
      y: ship.y - Math.sin(ship.angle) * 16,
      vx: -Math.cos(ship.angle) * 60 + (Math.random() - 0.5) * 40,
      vy: -Math.sin(ship.angle) * 60 + (Math.random() - 0.5) * 40,
      life: 0.5, maxLife: 0.5, size: 2.5, colour: '#fbbf24',
    });
  }
  void dt;
}

export function spawnScanParticles(state, x, y) {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    state.particles.push({
      x, y,
      vx: Math.cos(a) * 120, vy: Math.sin(a) * 120,
      life: 0.7, maxLife: 0.7, size: 2, colour: '#5eead4',
    });
  }
}

export function updateParticles(state, dt) {
  for (const p of state.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
  }
  state.particles = state.particles.filter((p) => p.life > 0);
}

export function drawParticles(ctx, state, cam) {
  for (const p of state.particles) {
    const sx = p.x - cam.x + 640;
    const sy = p.y - cam.y + 360;
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.colour;
    ctx.beginPath();
    ctx.arc(sx, sy, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
