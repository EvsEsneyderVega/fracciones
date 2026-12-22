/* Las tablas del puente, roto o arreglado. */
{
  const { color, dibujo } = JUEGO;

  dibujo.puente = function (c, x, y, roto) {
    for (let i = 0; i < 4; i++) {
      if (roto && i % 2) continue;
      c.save();
      c.translate(x + 4 + i * 8, y + 16);
      if (roto) c.rotate(i ? 0.3 : -0.24);
      dibujo.caja(c, -3.6, -16, 7.2, 32, 1, '#c08a52', color.linea, 1.2);
      c.restore();
    }
  };
}
