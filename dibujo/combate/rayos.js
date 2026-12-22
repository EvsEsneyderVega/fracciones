/* Los rayos del héroe. */
{
  const { color, dibujo, pelea } = JUEGO;

  dibujo.combate.rayos = function (c) {
    for (const { x, y, r, vx, col } of pelea.rayos) {
      const rombo = [
        [x - r, y],
        [x, y - r],
        [x + r * 1.3, y],
        [x, y + r],
      ];
      dibujo.elipse(c, x - Math.sign(vx) * 9, y, r * 1.3, r * 0.55, col, null);
      dibujo.poli(c, rombo, col, color.linea, 1.8);
    }
  };
}
