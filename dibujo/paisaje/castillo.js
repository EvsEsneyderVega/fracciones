/* El Castillo Entero. */
{
  const { color, dibujo } = JUEGO;

  dibujo.paisaje.castillo = function (c, x, y, e, luz) {
    c.save();
    c.translate(x, y);
    c.scale(e, e);
    const torre = (a, w, h, col) => {
      dibujo.caja(c, a - w / 2, -h, w, h, 0, col, color.linea, 2);
      dibujo.poli(
        c,
        [
          [a - w / 2 - 7, -h],
          [a + w / 2 + 7, -h],
          [a, -h - w * 1.1],
        ],
        '#ff5d73',
        color.linea,
        2,
      );
      for (let k = 0; k < 2; k++)
        dibujo.caja(
          c,
          a - 4,
          -h + 18 + k * 34,
          8,
          14,
          4,
          luz ? '#ffe07a' : color.roca3,
          color.linea,
          1.4,
        );
    };
    torre(-86, 34, 104, '#cfc3dc');
    torre(86, 34, 104, '#cfc3dc');
    dibujo.caja(c, -74, -74, 148, 74, 0, '#e4dbee', color.linea, 2);
    for (let i = 0; i < 7; i++)
      dibujo.caja(c, -72 + i * 21.5, -84, 13, 12, 0, '#e4dbee', color.linea, 2);
    torre(-42, 32, 142, '#d9cfe4');
    torre(42, 32, 142, '#d9cfe4');
    dibujo.caja(c, -25, -158, 50, 158, 0, '#f1eaf6', color.linea, 2);
    dibujo.caja(c, -14, -34, 28, 34, [14, 14, 0, 0], color.tronco, color.linea, 2);
    c.restore();
  };
}
