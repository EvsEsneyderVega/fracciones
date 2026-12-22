/* Botón de Sí o No. */
{
  const { el, menu } = JUEGO;

  menu.interruptor = (clave, texto) => {
    const b = el('button', {
      class: 'interruptor',
      type: 'button',
      role: 'switch',
      onclick: () => {
        JUEGO.audio.ajustar(clave, !JUEGO.audio.ajustes[clave]);
        pintar();
        JUEGO.audio.sonar('boton');
      },
    });
    const pintar = () => {
      const s = JUEGO.audio.ajustes[clave];
      b.setAttribute('aria-checked', s);
      b.replaceChildren(el('span', {}, texto), el('strong', {}, s ? 'Sí' : 'No'));
    };
    pintar();
    return b;
  };
}
