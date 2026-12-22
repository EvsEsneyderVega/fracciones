/* Polilla. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.polilla = [38, 34]; // ancho y alto del cuerpo

  dibujo.enemigos.polilla = function (c, t, col) {
    const a = Math.sin(t * 14) * 0.3;
    for (const k of [-1, 1]) {
      c.save();
      c.translate(k * 5, -20);
      c.scale(k * (1 - Math.abs(a)), 1);
      c.beginPath();
      c.moveTo(0, -4);
      c.bezierCurveTo(10, -24, 32, -22, 30, -6);
      c.quadraticCurveTo(26, 2, 14, 2);
      c.quadraticCurveTo(26, 6, 20, 16);
      c.quadraticCurveTo(8, 18, 0, 4);
      c.closePath();
      dibujo.forma(c, col, color.linea, 1.8);
      dibujo.elipse(c, 19, -8, 4.4, 4.4, '#fff4d9', color.linea, 1.2);
      c.restore();
    }
    dibujo.elipse(c, 0, -17, 8, 13, '#6b4a5c', color.linea, 2);
    c.strokeStyle = color.linea;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-3, -29);
    c.quadraticCurveTo(-8, -38, -12, -37);
    c.moveTo(3, -29);
    c.quadraticCurveTo(8, -38, 12, -37);
    c.stroke();
    dibujo.ojos(c, 0, -22, 0.7);
    dibujo.cejas(c, 0, -26, 0.7);
  };
}
