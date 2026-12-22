/* Los pedacitos que saltan con cada golpe. */
{
  const { color, dibujo, pelea } = JUEGO;

  dibujo.combate.particulas = function (c) {
    for (const { x, y, r, g, col } of pelea.particulas) {
      const triangulo = [
        [-r, r],
        [r, r],
        [0, -r],
      ];
      c.save();
      c.translate(x, y);
      c.rotate(g);
      dibujo.poli(c, triangulo, col, color.linea, 1.2);
      c.restore();
    }
  };
}
