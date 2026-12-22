/* TÍTULO: elegir espacio de guardado y héroe. */
{
  const { el, titulo } = JUEGO;

  JUEGO.escenas.titulo = {
    entrar() {
      const textos = JUEGO.datos.textos;
      const espacios = Array.from({ length: JUEGO.guardado.ESPACIOS }, (_, i) =>
        titulo.ficha(i + 1),
      );
      JUEGO.partida = null;
      JUEGO.audio.musica('titulo');
      titulo.cerrar = JUEGO.ui.abrir(
        el(
          'section',
          { class: 'titulo' },
          el('h1', {}, textos.titulo),
          el('p', {}, textos.subtitulo),
          el('ul', {}, espacios),
          JUEGO.menu.opciones(),
        ),
      );
    },

    salir() {
      titulo.cerrar();
    },

    dibujar(c) {
      JUEGO.encuadrar(c, { centro: 482, ancho: 400, suelo: 330, donde: 0.43 }, () =>
        JUEGO.dibujo.cuadros.portada(c, JUEGO.tiempo),
      );
    },
  };
}
