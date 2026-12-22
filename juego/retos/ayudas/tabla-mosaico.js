/* La cuenta de qué casillas del mosaico están ocupadas y por cuál pieza. No dibuja nada. */
JUEGO.retos.tablaMosaico = function (ancho, alto) {
  const ocupada = Array(ancho * alto).fill(null);
  const mover = (pieza, dx, dy) => pieza.celdas.map(([x, y]) => [x + dx, y + dy]);
  const adentro = ([x, y]) => x >= 0 && x < ancho && y >= 0 && y < alto;

  const tabla = {
    /* ¿Cabe la pieza con su esquina en la columna dx y la fila dy? */
    cabe: (pieza, dx, dy) =>
      mover(pieza, dx, dy).every(
        ([x, y]) => adentro([x, y]) && [null, pieza].includes(ocupada[y * ancho + x]),
      ),

    quitar(pieza) {
      ocupada.forEach((p, i) => {
        if (p === pieza) ocupada[i] = null;
      });
    },

    poner(pieza, dx, dy) {
      tabla.quitar(pieza);
      for (const [x, y] of mover(pieza, dx, dy)) ocupada[y * ancho + x] = pieza;
    },

    /* Dónde poner la pieza para que tape la casilla i. Prueba primero con su primera parte. */
    lugarPara(pieza, i) {
      const x = i % ancho;
      const y = Math.floor(i / ancho);
      return pieza.celdas
        .map(([a, b]) => [x - a, y - b])
        .find(([dx, dy]) => tabla.cabe(pieza, dx, dy));
    },
  };
  return tabla;
};
