/* Usar un objeto de la mochila, como comer dos mitades de manzana. */
{
  const { inventario } = JUEGO;

  /* Por qué no se puede usar ahora. Texto vacío: sí se puede. */
  inventario.porQueNo = function (id) {
    const { necesita } = JUEGO.datos.objetos[id].usar;
    const { inventario: tengo, vida, corazones } = JUEGO.partida;
    if (vida >= corazones) return 'Tus corazones están llenos.';
    const faltan = necesita - (tengo[id] || 0);
    return faltan > 0 ? `Te falta ${faltan} para formar 1 entera.` : '';
  };

  inventario.usar = function (id) {
    const { necesita, cura } = JUEGO.datos.objetos[id].usar;
    const p = JUEGO.partida;
    p.inventario[id] -= necesita;
    p.vida = Math.min(p.corazones, p.vida + cura);
    JUEGO.audio.sonar('bien');
    JUEGO.ui.aviso(`Recuperaste ${cura} corazón`);
    JUEGO.guardado.guardar(false);
  };
}
