/* Saltar de un hongo a otro. */
{
  const { exploracion, mundo } = JUEGO;

  exploracion.acciones.resorte = function (e) {
    const { heroe } = mundo;
    if (!JUEGO.inventario.tiene(e.requiere))
      return JUEGO.ui.dialogo('Hongo saltarín', [
        `Rebota mucho, pero te resbalas. Necesitas: ${JUEGO.datos.objetos[e.requiere].nombre.toLowerCase()}.`,
      ]);
    const f = mundo.cosas.find((o) => o.tipo === 'resorte' && o.id === e.hacia);
    JUEGO.audio.sonar('salto');
    heroe.salto = { x0: heroe.x, y0: heroe.y, x1: f.x, y1: f.y, t: 0 };
  };
}
