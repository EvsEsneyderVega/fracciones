/* Romper las rocas con el martillo. */
{
  const { exploracion } = JUEGO;

  exploracion.acciones.R = function () {
    if (!JUEGO.inventario.tiene('martillo'))
      return JUEGO.ui.dialogo('Rocas', [JUEGO.datos.textos.rocas]);
    JUEGO.audio.sonar('romper');
    JUEGO.marcar('rocas');
    exploracion.cargarMapa();
    exploracion.refrescarObjetivo();
    JUEGO.ui.aviso('¡El camino al templo está libre!');
  };
}
