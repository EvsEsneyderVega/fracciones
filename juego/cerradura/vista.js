/* El dibujo de la llave rota: cabeza, hueco que mide 1 entera y molde para las piezas. */
{
  const { cerradura, el } = JUEGO;

  cerradura.vista = ({ color, brillo }, molde) =>
    el(
      'div',
      { class: 'llave', style: `--metal:${color};--brillo:${brillo}` },
      el('div', { class: 'llave-cabeza' }),
      el(
        'div',
        { class: 'llave-cuerpo' },
        el('div', { class: 'hueco' }, el('span', {}, '1 entera')),
        molde,
        el('div', { class: 'marca', 'aria-hidden': 'true' }, '1'),
      ),
    );
}
