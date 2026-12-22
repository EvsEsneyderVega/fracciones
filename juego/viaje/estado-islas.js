/* Qué islas existen, cuáles están completas y cuáles se pueden visitar. */
{
  const { viaje } = JUEGO;

  viaje.existe = (i) => !!JUEGO.datos.islas[JUEGO.datos.mapa[i].id];
  viaje.completa = (i) => viaje.existe(i) && JUEGO.islaCompleta(JUEGO.datos.mapa[i].id);
  viaje.abierta = (i) =>
    viaje.existe(i) &&
    (i === 0 || viaje.completa(i - 1) || !!JUEGO.partida.islas[JUEGO.datos.mapa[i].id]);
  viaje.actual = () =>
    Math.max(
      0,
      JUEGO.datos.mapa.findIndex((m) => m.id === JUEGO.partida.isla),
    );
}
