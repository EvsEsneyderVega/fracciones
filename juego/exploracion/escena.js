/* ISLA: exploración vista desde arriba. Este archivo solo dice el orden de las cosas;
   cada paso está en su propio archivo. */
{
  const { dibujo, exploracion, mundo } = JUEGO;

  JUEGO.escenas.isla = {
    hud: true,
    vistaAlta: true,

    /* resultado: 'huyo' o 'perdio' si se viene de un combate */
    entrar({ enemigo, resultado } = {}) {
      if (mundo.deIsla !== JUEGO.partida.isla) {
        mundo.dormidos = {};
        mundo.deIsla = JUEGO.partida.isla;
      }
      exploracion.cargarMapa();
      JUEGO.audio.musica(mundo.isla.musica);
      if (resultado === 'huyo') exploracion.dormirEnemigo(enemigo, 3.5);
      if (resultado === 'perdio') exploracion.volverAFogata();
      exploracion.ubicarHeroe();
      mundo.camara = null;
      exploracion.refrescarObjetivo();
      exploracion.guardarPosicion();
      JUEGO.guardado.guardar(false);
      exploracion.dormirCercanos();
      exploracion.darBienvenida();
      if (resultado === 'perdio') exploracion.contarDerrota(enemigo);
    },

    actualizar(dt) {
      if (mundo.heroe.salto) return exploracion.volar(dt);
      exploracion.caminar(dt);
      exploracion.recoger();
      if (exploracion.moverEnemigos(dt)) return;
      exploracion.usarLoCercano();
      exploracion.guardarPosicion();
    },

    dibujar(c) {
      exploracion.moverCamara();
      dibujo.exploracion.mundo(c, JUEGO.tiempo);
      dibujo.corazones(c, 22, 22, JUEGO.partida);
    },
  };
}
