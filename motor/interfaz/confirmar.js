/* Pregunta de sí o no. */
{
  const { boton, botonSuave, el, ui } = JUEGO;

  ui.confirmar = function (titulo, texto, si, alAceptar) {
    const cerrar = ui.ventana(
      titulo,
      [
        el('p', {}, texto),
        el(
          'div',
          { class: 'fila' },
          botonSuave('Cancelar', () => cerrar(), { 'data-foco': true }),
          boton(si, () => {
            cerrar();
            alAceptar();
          }),
        ),
      ],
      { clase: 'pequena' },
    );
  };
}
