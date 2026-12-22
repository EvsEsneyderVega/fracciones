/* Mirar el puente roto. */
{
  const { exploracion } = JUEGO;

  exploracion.acciones.B = function () {
    JUEGO.ui.dialogo('Puente', [JUEGO.datos.textos.puenteRoto]);
  };
}
