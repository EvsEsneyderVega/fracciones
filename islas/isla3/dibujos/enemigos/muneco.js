/* Muñeco de nieve incompleto. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.muneco = [32, 52]; // ancho y alto del cuerpo

  dibujo.enemigos.muneco = function (c, t, col) {
    // le falta un pedazo de la panza
    const s = Math.sin(t * 4) * 1.2;
    dibujo.elipse(c, 0, -13, 17, 14, col, color.linea, 2);
    dibujo.poli(
      c,
      [
        [4, -20],
        [8, -15],
        [5, -10],
        [11, -6],
        [8, -1],
        [16, -4],
        [18.5, -13],
        [15, -21],
      ],
      '#7f97b8',
      color.linea,
      1.6,
    );
    c.strokeStyle = '#6b5570';
    c.lineWidth = 3;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-12, -28);
    c.lineTo(-24, -36 + s);
    c.moveTo(12, -28);
    c.lineTo(23, -34 - s);
    c.stroke();
    dibujo.elipse(c, 0, -36 + s * 0.5, 12, 11, col, color.linea, 2);
    dibujo.caja(c, -11, -29 + s * 0.5, 22, 5, 2, '#c23350', color.linea, 1.4);
    dibujo.poli(
      c,
      [
        [-5, -36 + s * 0.5],
        [-19, -33 + s * 0.5],
        [-5, -32 + s * 0.5],
      ],
      '#ff8f5a',
      color.linea,
      1.4,
    );
    dibujo.ojos(c, 0, -40 + s * 0.5, 0.7);
    dibujo.cejas(c, 0, -44 + s * 0.5, 0.7);
    dibujo.caja(c, -9, -59 + s * 0.5, 18, 12, 1, color.linea, null);
    dibujo.caja(c, -14, -49 + s * 0.5, 28, 4, 1, color.linea, null);
  };
}
