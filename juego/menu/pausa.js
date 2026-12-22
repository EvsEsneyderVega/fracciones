/* El menú de pausa. En combate (huir) cambian algunos botones. */
{
  const { boton, botonSuave, el, menu } = JUEGO;

  function irAlTitulo() {
    JUEGO.guardado.guardar(false);
    JUEGO.ui.cerrarTodo();
    JUEGO.ir('titulo');
  }

  function acciones(huir, cerrar) {
    const escapar = () => {
      cerrar();
      huir();
    };
    const agrandar = () => {
      menu.completa();
      cerrar();
    };
    return [
      boton('Seguir jugando', cerrar),
      huir
        ? botonSuave('Huir del combate', escapar)
        : botonSuave('Guardar avance', () => JUEGO.guardado.guardar(true)),
      menu.puedeCompleta() && botonSuave('Pantalla completa', agrandar),
      botonSuave('Guardar en archivo', () => JUEGO.guardado.exportar()),
      botonSuave('Ir al título', irAlTitulo),
    ];
  }

  menu.pausa = function (huir) {
    const ajustes = [!huir && menu.dificultad(), menu.opciones(), menu.controles()];
    const contenido = el(
      'div',
      { class: 'pausa' },
      el(
        'div',
        { class: 'columna' },
        acciones(huir, () => cerrar()),
      ),
      el('div', { class: 'columna' }, ajustes),
    );
    const cerrar = JUEGO.ui.ventana('Pausa', contenido, { clase: 'media' });
  };
}
