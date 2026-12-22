/* Eclipse, jefe de la isla. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.eclipse = [72, 78]; // ancho y alto del cuerpo

  dibujo.enemigos.eclipse = function (c, t, col) {
    // una luna grande a la que le falta un pedazo
    c.save();
    c.translate(0, -44);
    c.rotate(Math.sin(t * 1.6) * 0.08);
    dibujo.elipse(c, 0, 0, 42, 42, '#3b3f6b', color.linea, 2.6);
    // luna con el borde de atrás roto en picos, y tres pedazos sueltos flotando
    c.beginPath();
    c.arc(0, 0, 42, Math.PI * 0.42, Math.PI * 1.5);
    [
      [8, -30],
      [1, -20],
      [14, -10],
      [6, 2],
      [18, 10],
      [9, 20],
      [16, 30],
    ].forEach((q) => c.lineTo(...q));
    c.closePath();
    dibujo.forma(c, col, color.linea, 2.6);
    [
      [36, -34, 8],
      [50, -8, 6],
      [42, 22, 7],
    ].forEach(([x, y, r], i) => {
      const q = y + Math.sin(t * 2 + i * 2) * 4;
      dibujo.poli(
        c,
        [
          [x - r, q + r * 0.6],
          [x, q - r],
          [x + r, q + r * 0.4],
          [x + r * 0.2, q + r],
        ],
        col,
        color.linea,
        1.8,
      );
    });
    dibujo.elipse(c, -24, 18, 6, 5, '#e8c56a', color.linea, 1.4);
    dibujo.elipse(c, -8, 30, 4, 3.4, '#e8c56a', color.linea, 1.2);
    dibujo.elipse(c, -30, -12, 3.6, 3, '#e8c56a', color.linea, 1.2);
    dibujo.ojos(c, -12, -8, 1.8);
    dibujo.cejas(c, -12, -18, 1.8);
    c.beginPath();
    c.arc(-14, 20, 9, Math.PI * 1.15, Math.PI * 1.85);
    c.strokeStyle = color.linea;
    c.lineWidth = 2.6;
    c.stroke();
    c.restore();
  };
}
