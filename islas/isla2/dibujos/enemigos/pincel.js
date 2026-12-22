/* Pincel loco. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.pincel = [26, 56]; // ancho y alto del cuerpo

  dibujo.enemigos.pincel = function (c, t, col) {
    const g = Math.sin(t * 9) * 0.06;
    c.save();
    c.rotate(g);
    dibujo.caja(c, -4, -62, 8, 30, 4, '#e0a868', color.linea, 2);
    dibujo.caja(c, -8, -36, 16, 9, 1, '#c9c4d0', color.linea, 2);
    c.beginPath();
    c.moveTo(-9, -27);
    c.quadraticCurveTo(-20, -8, -9, 0);
    c.lineTo(9, 0);
    c.quadraticCurveTo(20, -8, 9, -27);
    c.closePath();
    dibujo.forma(c, col, color.linea, 2);
    dibujo.ojos(c, -2, -14, 0.8);
    dibujo.cejas(c, -2, -19, 0.8);
    c.restore();
  };
}
