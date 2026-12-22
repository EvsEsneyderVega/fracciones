/* Mirar una figura y elegir su fracción. */
{
  const { el, retos } = JUEGO;

  retos.tipos.elegirFraccion = function (r, responder) {
    return el(
      'div',
      {},
      el('div', { class: 'figura-grande' }, JUEGO.figura(r.figura)),
      el(
        'div',
        { class: 'opciones-reto' },
        r.opciones.map((o) =>
          el(
            'button',
            {
              class: 'opcion numero',
              type: 'button',
              onclick: (e) => responder(o === r.correcta, e.currentTarget),
            },
            JUEGO.fraccionHTML(o),
          ),
        ),
      ),
    );
  };
}
