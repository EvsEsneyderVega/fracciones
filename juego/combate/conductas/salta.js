/* Salta hacia el héroe. */
{
  const { combate, pelea } = JUEGO;

  combate.conductas.salta = function (dt) {
    const { enemigo } = pelea;
    if (!enemigo.enSuelo) return;
    enemigo.vx = 0;
    if ((enemigo.espera -= dt) <= 0) {
      enemigo.vx = Math.sign(pelea.heroe.x - enemigo.x || 1) * 115 * pelea.ficha.velocidad;
      enemigo.vy = -360;
      enemigo.enSuelo = false;
      enemigo.espera = 1 / pelea.ficha.velocidad;
    }
  };
}
