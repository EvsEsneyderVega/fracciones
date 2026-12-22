/* Mar con olas. */
{
  const { color, dibujo } = JUEGO;

  dibujo.paisaje.mar = function (c, y, t, tono = color.agua) {
    c.fillStyle = tono;
    c.fillRect(-700, y, 2040, 1500);
    c.strokeStyle = 'rgba(201,240,234,.35)';
    c.lineWidth = 2;
    c.lineCap = 'round';
    for (let i = 0; i < 34; i++) {
      const x = ((dibujo.azar(i, 5) * 700 + t * 8) % 700) - 30;
      const b = y + 10 + dibujo.azar(i, 6) * (350 - y);
      c.beginPath();
      c.moveTo(x, b);
      c.lineTo(x + 12 + dibujo.azar(i, 7) * 18, b);
      c.stroke();
    }
  };
}
