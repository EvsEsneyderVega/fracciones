/* Botones de las islas y panel de información. */
{
  const { boton, botonSuave, el, viaje } = JUEGO;

  /* Qué se puede decir de una isla ahora mismo */
  function estado(i) {
    if (!viaje.existe(i)) return 'Esta isla sigue entre nubes. ¡Muy pronto!';
    if (!viaje.abierta(i)) return 'Primero consigue el fragmento de la isla anterior.';
    if (viaje.completa(i)) return 'Ya recuperaste su fragmento.';
    if (i === viaje.actual()) return 'Estás aquí. Su fragmento te espera.';
    return 'Lista para explorar.';
  }

  function elegir(i) {
    viaje.elegida = i;
    JUEGO.audio.sonar('boton');
    viaje.mostrar();
  }

  function botonIsla({ nombre }, i) {
    const [x, y] = viaje.lugar(i);
    return el(
      'button',
      {
        type: 'button',
        class: i === viaje.elegida ? 'elegida' : '',
        style: `left:${x * 100}%;top:${y * 100}%`,
        'aria-label': `${i + 1}. ${nombre}`,
        onclick: () => elegir(i),
      },
      el('span', {}, String(i + 1)),
    );
  }

  function panel(i) {
    const { nombre, tema } = JUEGO.datos.mapa[i];
    const zarpar = i === viaje.actual() ? 'Desembarcar' : 'Navegar';
    return el(
      'div',
      { class: 'mapa-panel' },
      el('div', {}, el('h2', {}, nombre), el('p', {}, tema + '. ' + estado(i))),
      el(
        'div',
        { class: 'fila' },
        botonSuave('Volver', viaje.volver),
        boton(zarpar, viaje.zarpar, { 'data-foco': true, disabled: !viaje.abierta(i) }),
      ),
    );
  }

  viaje.mostrar = function () {
    viaje.cerrar?.();
    const i = viaje.elegida;
    const islas = el('div', { class: 'mapa-islas' }, JUEGO.datos.mapa.map(botonIsla));
    const contenido = el('section', { class: 'mapa' }, islas, panel(i));
    viaje.cerrar = JUEGO.ui.abrir(contenido, { alEscape: viaje.volver });
    if (JUEGO.audio.ajustes.voz) JUEGO.audio.decir(JUEGO.datos.mapa[i].nombre + '. ' + estado(i));
  };
}
