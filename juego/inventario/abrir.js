/* La ventana de la mochila: la Joya, los objetos y las llaves rotas. */
{
  const { el, inventario } = JUEGO;

  const joya = () =>
    el(
      'div',
      { class: 'mochila-joya' },
      inventario.lienzoJoya(110),
      el('p', {}, ...JUEGO.textoHTML(inventario.cuentaJoya())),
    );

  function llaves() {
    const { entidades } = JUEGO.datos.islas[JUEGO.partida.isla];
    const barras = Object.values(entidades)
      .filter((e) => e.llave)
      .map((e) => inventario.barraLlave(e.llave));
    return el('div', { class: 'mochila-llaves' }, el('h3', {}, 'Llaves rotas'), ...barras);
  }

  /* La tecla I también cierra la mochila */
  function cerrarConTecla(ventana, cerrar) {
    const alPresionar = (e) => {
      if (!ventana.isConnected) return removeEventListener('keydown', alPresionar, true);
      if (e.code !== 'KeyI' || e.repeat) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      cerrar();
      removeEventListener('keydown', alPresionar, true);
    };
    addEventListener('keydown', alPresionar, true);
  }

  inventario.abrir = function () {
    const objetos = inventario.objetos();
    const contenido = el('div', { class: 'mochila' }, joya(), objetos.vista, llaves());
    const cerrar = JUEGO.ui.ventana('Mochila', contenido, { clase: 'grande' });
    objetos.pintar();
    cerrarConTecla(contenido, cerrar);
  };
}
