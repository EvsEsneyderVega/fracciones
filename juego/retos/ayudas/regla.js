/* Barra que mide 1 entero, partida en partes iguales. */
{
  const { el, retos } = JUEGO;

  retos.regla = function (d, ...dentro) {
    return el(
      'div',
      { class: 'regla' },
      el(
        'div',
        { class: 'regla-partes', 'aria-hidden': 'true' },
        Array.from({ length: d }, () => el('span')),
      ),
      ...dentro,
    );
  };
}
