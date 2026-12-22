/* Hongo celeste que lanza al héroe. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.resorte = function (c, x, y, t) {
    // hongo saltarín
    const s = Math.sin(t * 4) * 1.5;
    dibujo.sombra(c, x, y - 1, 17);
    dibujo.caja(c, x - 6, y - 11, 12, 10, 3, '#fbeed6', color.linea, 1.6);
    c.beginPath();
    c.moveTo(x - 18, y - 9);
    c.bezierCurveTo(x - 17, y - 26 - s, x + 17, y - 26 - s, x + 18, y - 9);
    c.quadraticCurveTo(x, y - 4, x - 18, y - 9);
    c.closePath();
    dibujo.forma(c, '#4cc9f0', color.linea, 2);
    for (const [m, n, r] of [
      [-8, -14, 3],
      [1, -18, 3.4],
      [9, -13, 2.6],
    ])
      dibujo.elipse(c, x + m, y + n - s * 0.6, r, r * 0.75, '#fff4d9', null);
    const q = y - 36 - Math.abs(s) * 2.4;
    dibujo.poli(
      c,
      [
        [x, q],
        [x + 8, q + 9],
        [x - 8, q + 9],
      ],
      '#ffc845',
      color.linea,
      1.6,
    );
  };
}
