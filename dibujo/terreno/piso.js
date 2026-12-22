/* Baldosas de los templos y torres. Algunas tienen una grieta. */
{
  const { color, dibujo } = JUEGO;

  dibujo.terrenos.p = function (c, { x, y, col, fil, r }) {
    c.fillStyle = (col + fil) % 2 ? color.piso : color.piso2;
    c.fillRect(x, y, dibujo.LADO, dibujo.LADO);
    c.strokeStyle = 'rgba(43,33,64,.16)';
    c.lineWidth = 1;
    c.strokeRect(x + 0.5, y + 0.5, 31, 31);
    if (r(4) <= 0.8) return;
    c.beginPath();
    c.moveTo(x + 6, y + 8);
    c.lineTo(x + 14, y + 15);
    c.lineTo(x + 12, y + 24);
    c.stroke();
  };
}
