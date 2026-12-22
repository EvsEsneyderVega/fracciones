/* Casa. x, y es la esquina de arriba a la izquierda. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.H = function (c, x, y) {
    // casa: x, y es la esquina de arriba a la izquierda
    dibujo.caja(c, x + 6, y + 18, 84, 46, 2, '#fff0cf');
    dibujo.caja(c, x + 38, y + 36, 20, 28, 9, color.tronco);
    dibujo.caja(c, x + 14, y + 36, 15, 13, 2, '#8ed4dd');
    dibujo.caja(c, x + 67, y + 36, 15, 13, 2, '#8ed4dd');
    dibujo.poli(
      c,
      [
        [x - 1, y + 25],
        [x + 15, y - 14],
        [x + 81, y - 14],
        [x + 97, y + 25],
      ],
      color.techo,
    );
    c.strokeStyle = 'rgba(43,33,64,.28)';
    c.lineWidth = 1.4;
    for (let i = 1; i < 3; i++) {
      c.beginPath();
      c.moveTo(x + 15 - i * 5, y - 14 + i * 13);
      c.lineTo(x + 81 + i * 5, y - 14 + i * 13);
      c.stroke();
    }
  };
}
