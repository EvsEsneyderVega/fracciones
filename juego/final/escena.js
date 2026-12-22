/* FINAL de la isla: aparece Quebranto y se muestra el avance de la Joya. */
{
  const { final } = JUEGO;

  JUEGO.escenas.final = {
    entrar() {
      const isla = JUEGO.datos.islas[JUEGO.partida.isla];
      JUEGO.audio.musica('titulo');
      JUEGO.ui.dialogo('Quebranto', isla.dialogoFinal, final.resumen);
    },

    salir() {
      final.cerrar?.();
      final.cerrar = null;
    },

    dibujar(c) {
      JUEGO.encuadrar(c, { centro: 315, ancho: 480, suelo: 300, donde: 0.62 }, () =>
        JUEGO.dibujo.final(c, JUEGO.tiempo, final.fragmentoDeLaIsla()),
      );
    },
  };
}
