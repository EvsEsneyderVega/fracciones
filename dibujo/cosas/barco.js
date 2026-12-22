/* El barco del héroe. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.barco = function (c, x, y, t) {
    const o = Math.sin(t * 1.6) * 1.6;
    dibujo.caja(c, x - 2, y - 58 + o, 4, 46, 1, color.tronco);
    dibujo.poli(
      c,
      [
        [x + 3, y - 56 + o],
        [x + 27, y - 24 + o],
        [x + 3, y - 20 + o],
      ],
      '#fff4d9',
    );
    dibujo.poli(
      c,
      [
        [x - 3, y - 48 + o],
        [x - 20, y - 24 + o],
        [x - 3, y - 20 + o],
      ],
      '#ff5d73',
    );
    c.beginPath();
    c.moveTo(x - 30, y - 16 + o);
    c.lineTo(x + 32, y - 16 + o);
    c.quadraticCurveTo(x + 24, y + 4 + o, x, y + 4 + o);
    c.quadraticCurveTo(x - 22, y + 4 + o, x - 30, y - 16 + o);
    dibujo.forma(c, '#b9773f');
  };
}
