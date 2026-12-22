/* Murciélago. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.murcielago = [40, 32]; // ancho y alto del cuerpo

  dibujo.enemigos.murcielago = function (c, t, col) {
    const a = Math.sin(t * 12) * 9;
    for (const k of [-1, 1]) {
      c.beginPath();
      c.moveTo(k * 8, -20);
      c.quadraticCurveTo(k * 22, -36 + a, k * 34, -22 + a);
      c.lineTo(k * 26, -16 + a * 0.6);
      c.lineTo(k * 20, -10 + a * 0.4);
      c.lineTo(k * 14, -13);
      c.lineTo(k * 8, -10);
      c.closePath();
      dibujo.forma(c, col, color.linea, 1.8);
    }
    dibujo.poli(
      c,
      [
        [-9, -24],
        [-9, -37],
        [-2, -30],
      ],
      col,
    );
    dibujo.poli(
      c,
      [
        [9, -24],
        [9, -37],
        [2, -30],
      ],
      col,
    );
    dibujo.elipse(c, 0, -19, 12, 12, col, color.linea, 2);
    dibujo.ojos(c, 0, -20, 0.9);
    dibujo.cejas(c, 0, -25, 0.9);
    dibujo.poli(
      c,
      [
        [-4, -13],
        [-1, -13],
        [-2.5, -8],
      ],
      '#fff',
      color.linea,
      1,
    );
    dibujo.poli(
      c,
      [
        [1, -13],
        [4, -13],
        [2.5, -8],
      ],
      '#fff',
      color.linea,
      1,
    );
  };
}
