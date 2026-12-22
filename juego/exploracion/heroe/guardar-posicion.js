/* Recuerda dónde está el héroe. */
{
  const { exploracion, mundo } = JUEGO;

  exploracion.guardarPosicion = function () {
    JUEGO.avance().pos = { x: Math.round(mundo.heroe.x), y: Math.round(mundo.heroe.y) };
  };
}
