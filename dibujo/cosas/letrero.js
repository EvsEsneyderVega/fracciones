/* Letrero. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.letrero = function (c, x, y) {
    dibujo.sombra(c, x, y - 1, 10);
    dibujo.caja(c, x - 2.5, y - 16, 5, 16, 1, color.tronco);
    dibujo.caja(c, x - 14, y - 31, 28, 17, 2, '#c99358');
    c.strokeStyle = color.linea;
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(x - 9, y - 25);
    c.lineTo(x + 9, y - 25);
    c.moveTo(x - 9, y - 20);
    c.lineTo(x + 5, y - 20);
    c.stroke();
  };
}
