/* INTERFAZ: ventanas, diálogos y avisos. Mientras haya una ventana, el juego se pausa. */
JUEGO.ui = (() => {
  const { el } = JUEGO;
  const capas = document.getElementById('capas'), avisos = document.getElementById('avisos');
  const pila = [];

  function abrir(nodo, { alEscape, foco = true } = {}) {
    const antes = document.activeElement;
    const capa = el('div', { class: 'capa' }, nodo);
    const ficha = { capa, alEscape };
    pila.push(ficha); capas.append(capa);
    JUEGO.entrada.limpiar();
    if (foco) (capa.querySelector('[data-foco]') || capa.querySelector('button:not([disabled]):not(.cerrar)') || capa.querySelector('button'))?.focus({ preventScroll: true });
    return function cerrar() {
      const i = pila.indexOf(ficha);
      if (i < 0) return;
      pila.splice(i, 1); capa.remove(); JUEGO.entrada.limpiar();
      if (pila.length && antes?.isConnected) antes.focus({ preventScroll: true });
    };
  }
  addEventListener('keydown', e => {
    const f = pila[pila.length - 1];
    if (!f) return;
    if (e.code === 'Escape' && !e.repeat && f.alEscape) { e.preventDefault(); e.stopImmediatePropagation(); f.alEscape(); }
    if (e.code === 'Tab') {                      // el foco no se sale de la ventana
      const b = [...f.capa.querySelectorAll('button:not([disabled]), input')];
      if (!b.length) return;
      const i = b.indexOf(document.activeElement);
      if (e.shiftKey ? i <= 0 : i === b.length - 1) { e.preventDefault(); b[e.shiftKey ? b.length - 1 : 0].focus(); }
    }
  }, true);

  /* Ventana con título. Devuelve la función para cerrarla. */
  function ventana(titulo, contenido, { clase = '', cerrable = true, alCerrar } = {}) {
    let cerrar;
    const salir = () => { cerrar(); JUEGO.audio.callar(); alCerrar?.(); };
    const nodo = el('section', { class: 'ventana ' + clase, role: 'dialog', 'aria-label': titulo },
      el('header', {}, el('h2', {}, titulo),
        cerrable && el('button', { class: 'cerrar', type: 'button', 'aria-label': 'Cerrar', onclick: salir }, '×')),
      contenido);
    cerrar = abrir(nodo, { alEscape: cerrable ? salir : null });
    return cerrar;
  }

  /* Diálogo de varias líneas. Avanza con clic, Espacio, Enter o E. */
  function dialogo(nombre, lineas, alTerminar) {
    let i = 0;
    const texto = el('p', { class: 'dialogo-texto', 'aria-live': 'polite' });
    const boton = el('button', { class: 'boton', type: 'button', tabindex: -1 }, 'Seguir');
    const voz = el('button', { class: 'boton suave', type: 'button', tabindex: -1, onclick: e => { e.stopPropagation(); JUEGO.audio.decir(lineas[i]); } }, 'Escuchar');
    const caja = el('section', { class: 'dialogo', role: 'dialog', 'aria-label': nombre || 'Mensaje', onclick: avanzar },
      nombre && el('h3', {}, nombre), texto, el('div', { class: 'fila' }, voz, boton));
    const cerrar = abrir(caja, { foco: false });
    const teclas = e => {
      if (e.repeat || !['Space', 'Enter', 'KeyE'].includes(e.code) || pila[pila.length - 1]?.capa !== caja.parentNode) return;
      e.preventDefault(); e.stopImmediatePropagation(); avanzar();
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
      JUEGO.audio.callar(); cerrar(); alTerminar?.();
    }
    mostrar();
  }

  function aviso(texto) {
    const a = el('p', {}, ...JUEGO.textoHTML(texto));
    avisos.append(a); setTimeout(() => a.remove(), 3200);
  }

  function confirmar(titulo, texto, si, alAceptar) {
    const cerrar = ventana(titulo, [
      el('p', {}, texto),
      el('div', { class: 'fila' },
        el('button', { class: 'boton suave', type: 'button', 'data-foco': true, onclick: () => cerrar() }, 'Cancelar'),
        el('button', { class: 'boton', type: 'button', onclick: () => { cerrar(); alAceptar(); } }, si))
    ], { clase: 'pequena' });
  }

  return { abrir, ventana, dialogo, aviso, confirmar, hayCapa: () => pila.length > 0, cerrarTodo() { while (pila.length) pila.pop().capa.remove(); } };
})();
