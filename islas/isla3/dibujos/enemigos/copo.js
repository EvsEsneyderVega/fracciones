/* Copo roto. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.copo = [38, 38]; // ancho y alto del cuerpo

  dibujo.enemigos.copo = function (c, t, col) {
    c.save();
    c.translate(0, -20);
    c.rotate(t * 0.8);
    for (let i = 0; i < 6; i++) {
      if (i === 1) continue;
      c.save();
      c.rotate((i * dibujo.TAU) / 6);
      dibujo.caja(c, -3, -25, 6, 24, 2, col, color.linea, 1.8);
      dibujo.poli(
        c,
        [
          [0, -13],
          [-8, -21],
          [-5, -23],
          [0, -18],
          [5, -23],
          [8, -21],
        ],
        col,
        color.linea,
        1.4,
      );
      c.restore();
    }
    c.restore();
    dibujo.elipse(c, 0, -20, 12, 12, '#f4fbff', color.linea, 2);
    dibujo.ojos(c, 0, -20, 0.85);
    dibujo.cejas(c, 0, -25, 0.85);
  };
}
