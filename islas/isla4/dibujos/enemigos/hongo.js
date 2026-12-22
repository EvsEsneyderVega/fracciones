/* Hongo cascarrabias. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.hongo = [36, 36]; // ancho y alto del cuerpo

  dibujo.enemigos.hongo = function (c, t, col) {
    const s = Math.sin(t * 5) * 1.4;
    for (const k of [-8, 8]) dibujo.elipse(c, k, -2, 5, 3, color.linea, null);
    c.beginPath();
    c.moveTo(-11, -3);
    c.quadraticCurveTo(-9, -14, -10, -20);
    c.lineTo(10, -20);
    c.quadraticCurveTo(9, -14, 11, -3);
    c.closePath();
    dibujo.forma(c, '#fbeed6', color.linea, 2);
    c.beginPath();
    c.moveTo(-22, -18);
    c.bezierCurveTo(-20, -44 - s, 20, -44 - s, 22, -18);
    c.quadraticCurveTo(0, -12, -22, -18);
    c.closePath();
    dibujo.forma(c, col, color.linea, 2);
    for (const [x, y, r] of [
      [-10, -26, 3.6],
      [3, -32, 4],
      [13, -23, 3],
    ])
      dibujo.elipse(c, x, y - s * 0.5, r, r * 0.8, '#fff4d9', null);
    dibujo.ojos(c, -1, -10, 0.72);
    dibujo.cejas(c, -1, -14, 0.72);
  };
}
