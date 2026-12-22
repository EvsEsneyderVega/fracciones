/* Los muros de piedra. */
{
  const { color, dibujo } = JUEGO;

  dibujo.muro = function (c, x, y, col, fil, abajo) {
    c.fillStyle = color.roca;
    c.fillRect(x, y, 32.5, 32.5);
    c.fillStyle = color.roca2;
    c.beginPath();
    c.roundRect(x + 2, y + 2, 28, abajo ? 14 : 28, 5);
    c.fill();
    if (abajo) {
      c.fillStyle = color.roca3;
      c.fillRect(x, y + 18, 32.5, 14.5);
      c.strokeStyle = color.linea;
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(x, y + 18);
      c.lineTo(x + 32, y + 18);
      const m = 8 + dibujo.azar(col, fil) * 16;
      c.moveTo(x + m, y + 18);
      c.lineTo(x + m, y + 32);
      c.moveTo(x, y + 32);
      c.lineTo(x + 32, y + 32);
      c.stroke();
    }
  };
}
