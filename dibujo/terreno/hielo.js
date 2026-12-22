/* Hielo con rayitas de brillo. */
{
  const { dibujo } = JUEGO;

  dibujo.terrenos.h = function (c, casilla) {
    const { x, y, r } = casilla;
    const m = 5 + r(1) * 14;
    c.fillStyle = '#a9dcf0';
    c.fillRect(x, y, dibujo.LADO, dibujo.LADO);
    c.strokeStyle = 'rgba(255,255,255,.75)';
    c.lineWidth = 1.6;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x + m, y + 6 + r(2) * 8);
    c.lineTo(x + m - 5, y + 14 + r(2) * 8);
    if (r(3) > 0.5) {
      c.moveTo(x + m + 8, y + 13);
      c.lineTo(x + m, y + 27);
    }
    c.stroke();
    dibujo.bordeDePasto(c, casilla);
  };
}
