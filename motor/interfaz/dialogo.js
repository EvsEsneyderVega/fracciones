/* Diálogo de varias líneas. */
{
  const { botonSuave, el, ui } = JUEGO;

  /* Diálogo de varias líneas. Avanza con clic, Espacio, Enter o E. */
  ui.dialogo = function (nombre, lineas, alTerminar) {
    let i = 0;
    const texto = el('p', { class: 'dialogo-texto', 'aria-live': 'polite' });
    const boton = el('button', { class: 'boton', type: 'button', tabindex: -1 }, 'Seguir');
    const voz = botonSuave(
      'Escuchar',
      (e) => {
        e.stopPropagation();
        JUEGO.audio.decir(lineas[i]);
      },
      { tabindex: -1 },
    );
    const caja = el(
      'section',
      { class: 'dialogo', role: 'dialog', 'aria-label': nombre || 'Mensaje', onclick: avanzar },
      nombre && el('h3', {}, nombre),
      texto,
      el('div', { class: 'fila' }, voz, boton),
    );
    const cerrar = ui.abrir(caja, { foco: false });
    const teclas = (e) => {
      if (
        e.repeat ||
        !['Space', 'Enter', 'KeyE'].includes(e.code) ||
        ui.pila[ui.pila.length - 1]?.capa !== caja.parentNode
      )
        return;
      e.preventDefault();
      e.stopImmediatePropagation();
      avanzar();
    };
    document.activeElement?.blur?.();
    addEventListener('keydown', teclas, true);
    function mostrar() {
      texto.replaceChildren(...JUEGO.textoHTML(lineas[i]));
      boton.textContent = i === lineas.length - 1 ? 'Listo' : 'Seguir';
      if (JUEGO.audio.ajustes.voz) JUEGO.audio.decir(lineas[i]);
    }
    function avanzar() {
      JUEGO.audio.sonar('paso');
      if (++i < lineas.length) return mostrar();
      removeEventListener('keydown', teclas, true);
      JUEGO.audio.callar();
      cerrar();
      alTerminar?.();
    }
    mostrar();
  };
}
