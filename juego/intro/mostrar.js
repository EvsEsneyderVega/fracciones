/* Muestra el texto de la escena actual. */
{
  const { boton, botonSuave, el, intro } = JUEGO;

  intro.mostrar = function () {
    const e = JUEGO.datos.intro[intro.escena];
    intro.segundos = 0;
    intro.sono = false;
    intro.cerrar?.();
    const ultimo = intro.escena === JUEGO.datos.intro.length - 1;
    intro.cerrar = JUEGO.ui.abrir(
      el(
        'section',
        {
          class: 'intro',
          onclick: (e) => {
            if (!e.target.closest('button')) intro.siguiente();
          },
        },
        el(
          'button',
          { class: 'boton suave saltar', type: 'button', onclick: intro.terminar },
          'Saltar intro',
        ),
        el(
          'div',
          { class: 'intro-texto' },
          el('p', { 'aria-live': 'polite' }, ...JUEGO.textoHTML(e.texto)),
          el(
            'div',
            { class: 'fila' },
            botonSuave('Escuchar', () => JUEGO.audio.decir(e.texto)),
            boton(ultimo ? '¡A la aventura!' : 'Seguir', intro.siguiente, { 'data-foco': true }),
          ),
        ),
      ),
      { alEscape: intro.terminar },
    );
    if (JUEGO.audio.ajustes.voz) JUEGO.audio.decir(e.texto);
  };
}
