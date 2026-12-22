/* INTRO: escenas animadas. El orden y los textos están en datos/intro.js
   y los dibujos en dibujo/cuadros. */
{
  const { intro } = JUEGO;

  Object.assign(intro, {
    escena: 0, // número de la escena que se muestra
    segundos: 0, // tiempo desde que empezó esa escena
    previo: 0,
    cerrar: null,
  });

  JUEGO.escenas.intro = {
    entrar() {
      intro.escena = 0;
      intro.cerrar = null;
      intro.previo = JUEGO.tiempo;
      JUEGO.audio.musica('titulo');
      intro.mostrar();
    },

    salir() {
      intro.cerrar?.();
      intro.cerrar = null;
      JUEGO.audio.callar();
    },

    // El tiempo avanza aquí porque el texto es una ventana y pausa "actualizar"
    dibujar(c) {
      intro.segundos += JUEGO.tiempo - intro.previo;
      intro.previo = JUEGO.tiempo;
      const escenas = JUEGO.datos.intro;
      const nombre = escenas[Math.min(intro.escena, escenas.length - 1)].dibujo;
      const [centro, ancho] = intro.VERTICAL[nombre] || [320, 640];
      JUEGO.encuadrar(c, { centro, ancho, suelo: 335, donde: 0.68 }, () =>
        JUEGO.dibujo.cuadros[nombre](c, intro.segundos),
      );
    },
  };
}
