/* MAPA DE VIAJE: ir en barco de una isla a otra. La lista de islas está en datos/mapa.js */
{
  const { dibujo, viaje } = JUEGO;

  JUEGO.escenas.mapa = {
    vistaAlta: true,

    entrar() {
      viaje.elegida = viaje.actual();
      viaje.trayecto = null; // { de, a, t } mientras el barco navega
      JUEGO.audio.musica('titulo');
      viaje.mostrar();
    },

    salir() {
      viaje.cerrar?.();
      viaje.cerrar = null;
      JUEGO.audio.callar();
    },

    actualizar(dt) {
      if (viaje.trayecto) viaje.navegar(dt);
    },

    dibujar(c) {
      const t = JUEGO.tiempo;
      const radio = Math.min(JUEGO.ANCHO / (JUEGO.vertical ? 6 : 11), JUEGO.ALTO * 0.13);
      dibujo.viaje.mar(c, t);
      dibujo.viaje.ruta(c);
      JUEGO.datos.mapa.forEach((_, i) => dibujo.viaje.isla(c, t, i, radio));
      dibujo.viaje.barco(c, t, radio);
    },
  };
}
