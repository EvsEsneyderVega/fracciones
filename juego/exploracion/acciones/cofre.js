/* Armar la llave y abrir un cofre. */
{
  const { exploracion } = JUEGO;

  exploracion.acciones.cofre = function (e) {
    if (JUEGO.hecho('cofre:' + e.id)) return JUEGO.ui.aviso('Este cofre ya está abierto.');
    const llave = JUEGO.datos.llaves[e.llave];
    const faltan = Object.keys(llave.piezas).filter(
      (k) => !JUEGO.partida.piezas.includes(k),
    ).length;
    if (faltan)
      return JUEGO.ui.dialogo('Cofre cerrado', [
        `Se abre con la ${llave.nombre.toLowerCase()}. ${faltan === 1 ? 'Te falta 1 pieza.' : `Te faltan ${faltan} piezas.`}`,
      ]);
    JUEGO.cerradura.abrir(e.llave, () => {
      const texto = JUEGO.inventario.dar(e.recompensa);
      JUEGO.marcar('cofre:' + e.id);
      JUEGO.audio.sonar('premio');
      exploracion.refrescarObjetivo();
      const o = e.recompensa.objeto && JUEGO.datos.objetos[e.recompensa.objeto];
      JUEGO.ui.dialogo('¡Cofre abierto!', o ? [texto, o.descripcion] : [texto], () => {
        if (e.final) JUEGO.ir('final');
      });
    });
  };
}
