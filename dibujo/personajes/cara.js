/* Ojos y cejas de los enemigos. */
{
  const { color, dibujo } = JUEGO;

  dibujo.ojos = (c, x, y, s = 1) => {
    for (const k of [-1, 1]) {
      dibujo.elipse(c, x + k * 5 * s, y, 3.6 * s, 4.2 * s, '#fff', color.linea, 1.2);
      dibujo.elipse(c, x + k * 5 * s - 1.2 * s, y + 0.8 * s, 1.6 * s, 2 * s, color.linea, null);
    }
  };
  dibujo.cejas = (c, x, y, s = 1) => {
    c.strokeStyle = color.linea;
    c.lineWidth = 2.2 * s;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 9 * s, y - 3 * s);
    c.lineTo(x - 2 * s, y);
    c.moveTo(x + 9 * s, y - 3 * s);
    c.lineTo(x + 2 * s, y);
    c.stroke();
  };
}
