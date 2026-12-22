/* Avanzan los rayos del héroe y se revisa si le dieron al enemigo. */
{
  const { combate, pelea } = JUEGO;

  const acierta = (rayo, [ancho, alto]) =>
    pelea.estado === 'pelea' &&
    !combate.invisible() &&
    combate.tocan(rayo.x, rayo.y, rayo.r, pelea.enemigo, ancho, alto);

  combate.moverRayos = function (dt, caja) {
    for (const rayo of pelea.rayos) {
      rayo.x += rayo.vx * dt;
      if (combate.fueraDeEscena(rayo)) rayo.fuera = true;
      else if (acierta(rayo, caja)) {
        rayo.fuera = true;
        combate.impacto(rayo);
      }
    }
    pelea.rayos = pelea.rayos.filter((rayo) => !rayo.fuera);
  };
}
