/* Descuenta el tiempo de todo lo que dura unos segundos: escudos, golpes, esperas... */
{
  const { combate, pelea } = JUEGO;

  const DEL_HEROE = ['espera', 'inmune', 'empuje', 'dispara', 'sinChispas'];
  const DEL_ENEMIGO = ['golpe', 'escudo', 'despega'];

  const descontar = (cuerpo, nombres, dt) => {
    for (const n of nombres) cuerpo[n] = Math.max(0, (cuerpo[n] || 0) - dt);
  };

  combate.descontarRelojes = function (dt) {
    pelea.reloj -= dt;
    pelea.sacudida -= dt;
    descontar(pelea.heroe, DEL_HEROE, dt);
    descontar(pelea.enemigo, DEL_ENEMIGO, dt);
    if (pelea.operacion && (pelea.operacion.t -= dt) <= 0) pelea.operacion = null;
  };
}
