/* La explicación de un objeto, con el botón para usarlo si se puede. */
{
  const { botonSuave, el, inventario } = JUEGO;

  function botonUsar(id, alUsar) {
    const { usar } = JUEGO.datos.objetos[id];
    const motivo = inventario.porQueNo(id);
    return [
      ' ',
      el(
        'button',
        { class: 'boton', type: 'button', disabled: !!motivo, onclick: alUsar },
        ...JUEGO.textoHTML(usar.texto),
      ),
      ...(motivo ? [el('p', { class: 'nota' }, motivo)] : []),
    ];
  }

  inventario.detalle = function (id, alUsar) {
    const { nombre, descripcion, usar } = JUEGO.datos.objetos[id];
    return [
      el('h3', {}, nombre),
      el('p', {}, ...JUEGO.textoHTML(descripcion)),
      botonSuave('Escuchar', () => JUEGO.audio.decir(nombre + '. ' + descripcion)),
      ...(usar ? botonUsar(id, alUsar) : []),
    ];
  };
}
