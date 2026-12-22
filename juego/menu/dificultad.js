/* Botón para cambiar la dificultad. */
{
  const { el, menu } = JUEGO;

  /* Cambia entre fácil, normal y difícil. Vale desde el próximo combate. */
  menu.dificultad = () => {
    const D = JUEGO.datos.dificultad;
    const ids = Object.keys(D);
    const b = el('button', {
      class: 'interruptor',
      type: 'button',
      onclick: () => {
        JUEGO.partida.dificultad = ids[(ids.indexOf(JUEGO.dificultad()) + 1) % ids.length];
        JUEGO.guardado.guardar(false);
        pintar();
        JUEGO.audio.sonar('boton');
      },
    });
    const pintar = () =>
      b.replaceChildren(
        el('span', {}, 'Dificultad'),
        el('strong', {}, D[JUEGO.dificultad()].nombre),
      );
    pintar();
    return b;
  };
}
