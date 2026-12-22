/* Entregar una recompensa. */
{
  const { inventario } = JUEGO;

  inventario.llaveDe = (pieza) => Object.values(JUEGO.datos.llaves).find((l) => pieza in l.piezas);

  /* recompensa: { pieza } | { objeto, cantidad } | { fragmento } | { corazon } | { chispa }. Devuelve el texto para mostrar. */
  inventario.dar = function (r) {
    const p = JUEGO.partida;
    if (r.pieza) {
      if (!p.piezas.includes(r.pieza)) p.piezas.push(r.pieza);
      const llave = inventario.llaveDe(r.pieza);
      return `Conseguiste una pieza de la ${llave.nombre.toLowerCase()}: {${llave.piezas[r.pieza]}}`;
    }
    if (r.fragmento) {
      if (!p.fragmentos.includes(r.fragmento)) p.fragmentos.push(r.fragmento);
      return `¡Recuperaste un fragmento de la Joya Entera: {${JUEGO.datos.joya.fragmentos[r.fragmento - 1]}/${JUEGO.datos.joya.partes}}!`;
    }
    if (r.corazon) {
      p.corazones += r.corazon;
      p.vida = p.corazones;
      return '¡Ganaste un corazón más! Ahora tienes ' + p.corazones + '.';
    }
    if (r.chispa) {
      p.chispas = (p.chispas || 0) + r.chispa;
      return '¡Ganaste una chispa más para disparar en los combates!';
    }
    p.inventario[r.objeto] = (p.inventario[r.objeto] || 0) + (r.cantidad || 1);
    return `Conseguiste: ${JUEGO.datos.objetos[r.objeto].nombre}`;
  };
}
