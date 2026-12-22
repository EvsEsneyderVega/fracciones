/* Tocar la figura correcta. */
{
  const { el, retos } = JUEGO;

  retos.tipos.elegirFigura = function (r, responder) {
    return el(
      'div',
      { class: 'opciones-reto' },
      r.opciones.map((f, i) =>
        el(
          'button',
          {
            class: 'opcion',
            type: 'button',
            'aria-label': 'Figura ' + (i + 1),
            onclick: (e) => responder(i === r.correcta, e.currentTarget),
          },
          JUEGO.figura(f),
        ),
      ),
    );
  };
}
