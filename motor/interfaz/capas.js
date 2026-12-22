/* Pila de ventanas abiertas. Mientras haya una, el juego se pausa. */
{
  const { el, ui } = JUEGO;

  ui.pila = [];
  ui.abrir = function (nodo, { alEscape, foco = true } = {}) {
    const antes = document.activeElement;
    const capa = el('div', { class: 'capa' }, nodo);
    const ficha = { capa, alEscape };
    ui.pila.push(ficha);
    JUEGO.pantalla.capas.append(capa);
    JUEGO.entrada.limpiar();
    if (foco)
      (
        capa.querySelector('[data-foco]') ||
        capa.querySelector('button:not([disabled]):not(.cerrar)') ||
        capa.querySelector('button')
      )?.focus({ preventScroll: true });
    return function cerrar() {
      const i = ui.pila.indexOf(ficha);
      if (i < 0) return;
      ui.pila.splice(i, 1);
      capa.remove();
      JUEGO.entrada.limpiar();
      if (ui.pila.length && antes?.isConnected) antes.focus({ preventScroll: true });
    };
  };
  ui.hayCapa = () => ui.pila.length > 0;
  ui.cerrarTodo = function () {
    while (ui.pila.length) ui.pila.pop().capa.remove();
  };
}
