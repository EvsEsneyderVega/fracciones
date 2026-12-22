/* Los pedacitos vuelan, giran y desaparecen. */
{
  const { combate, pelea } = JUEGO;

  combate.moverParticulas = function (dt) {
    for (const p of pelea.particulas) {
      p.t -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 600 * dt;
      p.g += dt * 6;
    }
    pelea.particulas = pelea.particulas.filter((p) => p.t > 0);
  };
}
