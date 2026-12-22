/* Gólem, jefe de la isla. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.golem = [54, 90]; // ancho y alto del cuerpo

  dibujo.enemigos.golem = function (c, t, col) {
    const s = Math.sin(t * 2.4) * 1.6;
    dibujo.caja(c, -24, -18, 19, 18, 4, color.roca3, color.linea, 2);
    dibujo.caja(c, 6, -18, 19, 18, 4, color.roca3, color.linea, 2);
    dibujo.caja(c, -46, -62 + s, 18, 42, 8, col, color.linea, 2);
    dibujo.caja(c, 28, -62 - s, 18, 42, 8, col, color.linea, 2);
    dibujo.poli(
      c,
      [
        [-32, -70 + s],
        [32, -70 + s],
        [24, -14],
        [-24, -14],
      ],
      col,
      color.linea,
      2.4,
    );
    dibujo.caja(c, -20, -94 + s, 40, 30, 7, color.roca2, color.linea, 2.4);
    dibujo.caja(c, -14, -84 + s, 28, 9, 4, color.linea, null);
    for (const k of [-6, 6]) dibujo.elipse(c, k, -79.5 + s, 3.4, 3.4, '#ffc845', null);
    dibujo.poli(
      c,
      [
        [0, -30 + s],
        [-10, -53 + s],
        [10, -53 + s],
      ],
      color.joya[0],
      color.linea,
      2,
    );
    c.beginPath();
    c.moveTo(18, -66);
    c.lineTo(12, -56);
    c.lineTo(20, -48);
    c.strokeStyle = color.linea;
    c.lineWidth = 1.6;
    c.stroke();
  };
}
