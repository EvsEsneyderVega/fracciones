/* Elegir con quién jugar. */
{
  const { el, titulo } = JUEGO;

  titulo.elegirHeroe = function (n) {
    const boton = (id) => {
      const c = el('canvas', { width: 240, height: 240 });
      const x = c.getContext('2d');
      x.scale(5, 5);
      JUEGO.dibujo.persona(x, 24, 43, id);
      return el(
        'button',
        {
          class: 'heroe',
          type: 'button',
          onclick: () => {
            if (JUEGO.entrada.tactil) JUEGO.menu.completa(true);
            quitar();
            JUEGO.partida = JUEGO.guardado.nueva(n, id);
            JUEGO.guardado.guardar(false);
            JUEGO.ir('intro');
          },
        },
        c,
        JUEGO.datos.textos.heroes[id],
      );
    };
    const quitar = JUEGO.ui.ventana(
      '¿Con quién quieres jugar?',
      el('div', { class: 'fila centro' }, Object.keys(JUEGO.datos.textos.heroes).map(boton)),
      { clase: 'pequena' },
    );
  };
}
