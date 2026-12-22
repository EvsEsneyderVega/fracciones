/* Quebranto. */
{
  const { color, dibujo } = JUEGO;

  dibujo.hechicero = function (c, x, y, t, e = 1) {
    c.save();
    c.translate(x, y + Math.sin(t * 2) * 5);
    c.scale(e, e);
    dibujo.poli(
      c,
      [
        [-26, 0],
        [-18, 9],
        [-10, 1],
        [0, 11],
        [10, 1],
        [18, 9],
        [26, 0],
        [13, -46],
        [-13, -46],
      ],
      '#46306b',
      color.linea,
      2.4,
    );
    dibujo.poli(
      c,
      [
        [-6, 2],
        [0, 9],
        [6, 2],
        [3, -44],
        [-3, -44],
      ],
      '#6d3f8f',
      null,
    );
    dibujo.poli(
      c,
      [
        [13, -44],
        [38, -62],
        [42, -55],
        [17, -32],
      ],
      '#46306b',
      color.linea,
      2,
    );
    dibujo.elipse(c, 41, -60, 5, 5, '#b9e07a', color.linea, 1.6);
    dibujo.elipse(c, 0, -56, 14, 14, '#b9e07a', color.linea, 2.2);
    dibujo.poli(
      c,
      [
        [-10, -48],
        [0, -30],
        [10, -48],
        [0, -44],
      ],
      '#e9e2f2',
      color.linea,
      1.6,
    );
    dibujo.ojos(c, 0, -57, 1);
    dibujo.cejas(c, 0, -62, 1.1);
    dibujo.poli(
      c,
      [
        [-22, -64],
        [22, -64],
        [9, -72],
        [15, -100],
        [1, -92],
        [-9, -72],
      ],
      '#2f1f4d',
      color.linea,
      2.4,
    );
    dibujo.caja(c, -10, -72, 20, 5, 1, '#ff5d73', color.linea, 1.4);
    c.strokeStyle = '#8a5a3a';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(44, -88);
    c.lineTo(38, 0);
    c.stroke();
    dibujo.elipse(c, 44, -92, 8, 8, '#c8ff5a', color.linea, 2);
    c.restore();
  };
}
