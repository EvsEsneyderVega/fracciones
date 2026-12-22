/* Abrir un mural o una puerta resolviendo sus retos. */
{
  const { exploracion } = JUEGO;

  /* Los textos de la puerta: islas/.../puertas.js */
  exploracion.puertaDe = (e) => JUEGO.datos.puertas[e.aspecto || 'mural'];

  function faltaElObjeto(e) {
    const { cerrada, texto } = exploracion.puertaDe(e);
    const objeto = JUEGO.datos.objetos[e.requiere].nombre.toLowerCase();
    JUEGO.ui.dialogo(cerrada, [`${texto} Necesitas: ${objeto}.`]);
  }

  function abrir(e) {
    JUEGO.marcar('mural:' + e.id);
    JUEGO.audio.sonar('premio');
    exploracion.cargarMapa();
    exploracion.refrescarObjetivo();
    JUEGO.ui.aviso(exploracion.puertaDe(e).abierta);
  }

  exploracion.acciones.mural = function (e) {
    if (!JUEGO.inventario.tiene(e.requiere)) return faltaElObjeto(e);
    JUEGO.retos.abrir(e.retos, () => abrir(e), { titulo: exploracion.puertaDe(e).titulo });
  };
}
