/* Escape cierra y Tab no se sale de la ventana. */
{
  const { ui } = JUEGO;

  addEventListener(
    'keydown',
    (e) => {
      const f = ui.pila[ui.pila.length - 1];
      if (!f) return;
      if (e.code === 'Escape' && !e.repeat && f.alEscape) {
        e.preventDefault();
        e.stopImmediatePropagation();
        f.alEscape();
      }
      if (e.code === 'Tab') {
        // el foco no se sale de la ventana
        const b = [...f.capa.querySelectorAll('button:not([disabled]), input')];
        if (!b.length) return;
        const i = b.indexOf(document.activeElement);
        if (e.shiftKey ? i <= 0 : i === b.length - 1) {
          e.preventDefault();
          b[e.shiftKey ? b.length - 1 : 0].focus();
        }
      }
    },
    true,
  );
}
