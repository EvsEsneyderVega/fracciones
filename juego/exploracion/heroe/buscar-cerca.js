/* Busca con qué puede interactuar el héroe. */
{
  const { exploracion, mundo } = JUEGO;

  exploracion.buscarCerca = function () {
    const { heroe } = mundo;
    let mejor = null;
    let d = 40;
    for (const e of mundo.cosas) {
      if (
        !exploracion.acciones[e.tipo] ||
        (e.tipo === 'R' && JUEGO.hecho('rocas')) ||
        (e.tipo === 'mural' && JUEGO.hecho('mural:' + e.id))
      )
        continue;
      const k = Math.hypot(e.x - heroe.x, e.y - 6 - heroe.y) - (e.tipo === 'barco' ? 36 : 0);
      if (k < d) {
        d = k;
        mejor = e;
      }
    }
    if (!mejor && !JUEGO.hecho('puente'))
      for (const dx of [-26, 26]) {
        const col = Math.floor((heroe.x + dx) / exploracion.TAM);
        const fil = Math.floor(heroe.y / exploracion.TAM);
        if (mundo.suelo[fil]?.[col] === 'B')
          return { tipo: 'B', x: col * exploracion.TAM + 16, y: fil * exploracion.TAM + 28 };
      }
    return mejor;
  };
}
