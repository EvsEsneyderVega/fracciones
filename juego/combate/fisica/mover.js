/* Mueve un cuerpo: velocidad, gravedad, plataformas y suelo. */
{
  const { combate, limitar, pelea } = JUEGO;

  combate.moverCuerpo = function (o, dt, dejarCaer) {
    const y0 = o.y;
    o.x = limitar(o.x + o.vx * dt, 20, 620);
    if (o.vuela) return;
    o.vy += combate.GRAVEDAD * dt;
    o.y += o.vy * dt;
    o.enSuelo = false;
    if (o === pelea.heroe && !dejarCaer && o.vy >= 0)
      for (const p of pelea.plataformas)
        if (y0 <= p.y + 0.5 && o.y >= p.y && o.x > p.x - 8 && o.x < p.x + p.w + 8) {
          o.y = p.y;
          o.vy = 0;
          o.enSuelo = true;
        }
    if (o.y >= combate.SUELO) {
      o.y = combate.SUELO;
      o.vy = 0;
      o.enSuelo = true;
    }
  };
}
