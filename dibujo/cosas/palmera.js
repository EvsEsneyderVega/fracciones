/* Palmera. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.P = function (c, x, y, a = 0) {
    dibujo.sombra(c, x, y - 2, 12);
    c.beginPath();
    c.moveTo(x - 3, y - 2);
    c.quadraticCurveTo(x + 4, y - 20, x + 1, y - 36);
    c.lineTo(x + 6, y - 36);
    c.quadraticCurveTo(x + 9, y - 18, x + 4, y - 2);
    c.closePath();
    dibujo.forma(c, color.tronco);
    for (let i = 0; i < 6; i++) {
      c.save();
      c.translate(x + 3, y - 37);
      c.rotate((i * dibujo.TAU) / 6 + a * 0.06);
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(10, -9, 20, 2);
      c.quadraticCurveTo(9, 0, 0, 0);
      dibujo.forma(c, i % 2 ? color.hoja2 : color.hoja, color.linea, 1.2);
      c.restore();
    }
  };
}
