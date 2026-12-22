/* Árbol. La isla puede cambiarlo por un pino o un hongo con sus "colores". */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.T = function (c, x, y, a = 0) {
    if (color.arbol === 'hongo') {
      dibujo.sombra(c, x, y - 2, 13);
      c.beginPath();
      c.moveTo(x - 5, y - 2);
      c.quadraticCurveTo(x - 2, y - 14, x - 4, y - 24);
      c.lineTo(x + 4, y - 24);
      c.quadraticCurveTo(x + 2, y - 14, x + 5, y - 2);
      c.closePath();
      dibujo.forma(c, '#fbeed6');
      const o = a * 0.8;
      c.beginPath();
      c.moveTo(x - 17 + o, y - 22);
      c.bezierCurveTo(x - 16 + o, y - 46, x + 16 + o, y - 46, x + 17 + o, y - 22);
      c.quadraticCurveTo(x + o, y - 15, x - 17 + o, y - 22);
      c.closePath();
      dibujo.forma(c, color.hoja);
      for (const [m, n, r] of [
        [-7, -29, 3.4],
        [5, -34, 2.8],
        [9, -25, 2.4],
      ])
        dibujo.elipse(c, x + m + o, y + n, r, r * 0.8, color.hoja2, null);
      return;
    }
    if (color.pino) {
      // pino nevado
      dibujo.sombra(c, x, y - 2, 14);
      dibujo.caja(c, x - 3, y - 10, 6, 9, 1, color.tronco);
      for (let i = 0; i < 3; i++) {
        const w = 16 - i * 4;
        const q = y - 8 - i * 10;
        const d = a * i;
        dibujo.poli(
          c,
          [
            [x - w + d, q],
            [x + w + d, q],
            [x + d * 1.4, q - 18],
          ],
          color.hoja,
          color.linea,
          1.5,
        );
        dibujo.poli(
          c,
          [
            [x - w * 0.42 + d, q - 10],
            [x + w * 0.42 + d, q - 10],
            [x + d * 1.4, q - 17],
          ],
          color.hoja2,
          null,
        );
      }
      return;
    }
    dibujo.sombra(c, x, y - 2, 15);
    dibujo.caja(c, x - 3.5, y - 14, 7, 13, 2, color.tronco);
    dibujo.elipse(c, x, y - 25, 16, 15, color.hoja);
    dibujo.elipse(c, x - 4 + a * 2, y - 30, 8, 6, color.hoja2, null);
  };
}
