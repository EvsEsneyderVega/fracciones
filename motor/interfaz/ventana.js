/* Ventana con título. */
{
  const { el, ui } = JUEGO;

  /* Ventana con título. Devuelve la función para cerrarla. */
  ui.ventana = function (titulo, contenido, { clase = '', cerrable = true, alCerrar } = {}) {
    let cerrar;
    const salir = () => {
      cerrar();
      JUEGO.audio.callar();
      alCerrar?.();
    };
    const nodo = el(
      'section',
      { class: 'ventana ' + clase, role: 'dialog', 'aria-label': titulo },
      el(
        'header',
        {},
        el('h2', {}, titulo),
        cerrable &&
          el(
            'button',
            { class: 'cerrar', type: 'button', 'aria-label': 'Cerrar', onclick: salir },
            '×',
          ),
      ),
      contenido,
    );
    cerrar = ui.abrir(nodo, { alEscape: cerrable ? salir : null });
    return cerrar;
  };
}
