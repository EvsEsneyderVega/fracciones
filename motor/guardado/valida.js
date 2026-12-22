/* ¿Es una partida de este juego? */
{
  const { guardado } = JUEGO;

  guardado.valida = function (p) {
    return (
      !!p &&
      p.version === 2 &&
      typeof p.islas === 'object' &&
      !!p.islas &&
      typeof p.taller === 'object' &&
      !!p.taller &&
      !!JUEGO.datos.islas[p.isla] &&
      !!JUEGO.datos.textos.heroes[p.heroe] &&
      typeof p.hechos === 'object' &&
      !!p.hechos &&
      typeof p.inventario === 'object' &&
      !!p.inventario &&
      Array.isArray(p.piezas) &&
      Array.isArray(p.fragmentos) &&
      p.vida > 0 &&
      p.corazones > 0 &&
      Number.isFinite(p.segundos)
    );
  };
}
