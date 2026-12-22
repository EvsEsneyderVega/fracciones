/* Lista de controles. */
{
  const { el, menu } = JUEGO;

  menu.controles = () =>
    el(
      'dl',
      { class: 'controles' },
      ...[
        ['Moverse', 'Flechas o WASD'],
        ['Hablar, abrir, usar', 'Espacio, Enter o E'],
        ['Saltar (combate)', 'Espacio, ↑ o W'],
        ['Rayo simple / doble', 'Z / X, o J / K'],
        ['Mochila', 'I'],
      ].flatMap(([a, b]) => [el('dt', {}, a), el('dd', {}, b)]),
    );
}
