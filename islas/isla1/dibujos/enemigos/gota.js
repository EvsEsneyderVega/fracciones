/* Gota. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.gota = [36, 34]; // ancho y alto del cuerpo

  dibujo.enemigos.gota = function (c, t, col) {
    const s = Math.sin(t * 5) * 1.6;
    c.beginPath();
    c.moveTo(0, -36 - s);
    c.bezierCurveTo(8, -26, 18 + s, -18, 17 + s, -8);
    c.bezierCurveTo(16, 2, -16, 2, -17 - s, -8);
    c.bezierCurveTo(-18 - s, -18, -8, -26, 0, -36 - s);
    dibujo.forma(c, col, color.linea, 2);
    dibujo.elipse(c, 7, -20, 3, 4.6, 'rgba(255,255,255,.5)', null);
    dibujo.ojos(c, -2, -13);
    dibujo.cejas(c, -2, -18);
  };
}
