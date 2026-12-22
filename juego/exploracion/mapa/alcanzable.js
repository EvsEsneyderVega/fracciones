/* ¿Se puede llegar caminando desde el inicio? */
{
  const { exploracion, mundo } = JUEGO;

  /* ¿Se puede llegar caminando desde el inicio? Evita que alguien quede encerrado si cambia el mapa. */
  exploracion.alcanzable = function (x, y) {
    const casilla = (a, b) =>
      Math.floor((b - 4) / exploracion.TAM) * mundo.ancho + Math.floor(a / exploracion.TAM);
    const meta = casilla(x, y);
    const cola = [casilla(mundo.isla.inicio.x, mundo.isla.inicio.y)];
    const vistas = new Set(cola);
    for (const i of cola) {
      if (i === meta) return true;
      const h =
        JUEGO.inventario.tiene('botas') &&
        mundo.cosas.find((o) => o.tipo === 'resorte' && casilla(o.x, o.y) === i);
      const f = h && mundo.cosas.find((o) => o.id === h.hacia);
      if (f && !vistas.has(casilla(f.x, f.y))) {
        vistas.add(casilla(f.x, f.y));
        cola.push(casilla(f.x, f.y));
      }
      for (const j of [i + 1, i - 1, i + mundo.ancho, i - mundo.ancho])
        if (
          !vistas.has(j) &&
          mundo.solido[Math.floor(j / mundo.ancho)]?.[j % mundo.ancho] === false
        ) {
          vistas.add(j);
          cola.push(j);
        }
    }
    return false;
  };
}
