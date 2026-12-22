/* Lugar de cada isla en el mapa. */
{
  const { viaje } = JUEGO;

  /* Lugar de cada isla, de 0 a 1. El camino va en zigzag. */
  viaje.lugar = function (i) {
    if (JUEGO.vertical) {
      const f = i >> 1;
      const c = f % 2 ? 1 - (i % 2) : i % 2;
      return [0.27 + c * 0.46, 0.15 + f * 0.155 + (c ? 0.03 : 0)];
    }
    const f = i >> 2;
    const c = f ? 3 - (i % 4) : i % 4;
    return [0.14 + c * 0.24, 0.2 + f * 0.3 + (c % 2 ? 0.05 : 0)];
  };
  viaje.punto = (i) => {
    const [x, y] = viaje.lugar(i);
    return [x * JUEGO.ANCHO, y * JUEGO.ALTO];
  };
}
