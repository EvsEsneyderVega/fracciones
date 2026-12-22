/* Cuánto vale cada rayo con este enemigo. */
{
  const { combate, frac, pelea } = JUEGO;

  // isla 3: se completa hasta 1 en vez de vaciar
  /* Cuánto vale cada rayo con este enemigo. Con el cristal de partes, siempre es 1 o 2 de sus partes. */
  combate.valorRayo = function (boton) {
    if (combate.hayQueComparar()) return frac.leer(pelea.enemigo.par[boton - 1]);
    const o = Object.entries(JUEGO.datos.objetos).find(([, q]) => q.boton === boton)[1];
    const a = frac.leer(o.ataque);
    return JUEGO.inventario.tiene('cristalPartes') || !Number.isInteger((a.n * pelea.partes) / a.d)
      ? { n: boton, d: pelea.partes }
      : a;
  };
}
