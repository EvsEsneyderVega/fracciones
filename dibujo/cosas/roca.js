/* Roca que se rompe con el martillo. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.R = function (c, x, y) {
    dibujo.poli(
      c,
      [
        [x - 15, y - 2],
        [x - 13, y - 19],
        [x - 3, y - 29],
        [x + 10, y - 23],
        [x + 15, y - 8],
        [x + 12, y],
      ],
      color.roca2,
    );
    c.beginPath();
    c.moveTo(x - 3, y - 28);
    c.lineTo(x + 1, y - 17);
    c.lineTo(x - 5, y - 10);
    c.lineTo(x - 1, y - 3);
    c.strokeStyle = color.linea;
    c.lineWidth = 1.4;
    c.stroke();
  };
}
