/* Resolver un altar. */
{
  const { exploracion } = JUEGO;

  exploracion.acciones.altar = function (e) {
    if (JUEGO.hecho('altar:' + e.id)) return JUEGO.ui.aviso('Este altar ya está completo.');
    JUEGO.retos.abrir(
      e.retos,
      () => {
        JUEGO.marcar('altar:' + e.id);
        JUEGO.audio.sonar('premio');
        if (e.arregla) {
          JUEGO.marcar(e.arregla);
          exploracion.cargarMapa();
        }
        JUEGO.ui.dialogo('Altar completo', [
          e.arregla ? JUEGO.datos.textos.puenteListo : JUEGO.inventario.dar(e.recompensa),
        ]);
        JUEGO.guardado.guardar(false);
        exploracion.refrescarObjetivo();
      },
      { titulo: 'Altar de fracciones' },
    );
  };
}
