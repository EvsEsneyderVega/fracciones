/* Opciones de sonido y lectura. */
{
  const { el, menu } = JUEGO;

  menu.opciones = () =>
    el(
      'div',
      { class: 'opciones' },
      menu.interruptor('musica', 'Música'),
      menu.interruptor('efectos', 'Efectos'),
      menu.interruptor('voz', 'Leer en voz alta'),
    );
}
