/* La Joya brilla sobre el castillo. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cuadros.castillo = function (c, t) {
    dibujo.paisaje.cielo(c, '#5a86c9', '#ffd9a8');
    dibujo.paisaje.mar(c, 280, t);
    dibujo.elipse(c, 320, 292, 230, 34, color.pasto, color.linea, 2);
    const z = 1 + t * 0.012;
    c.save();
    c.translate(320, 200);
    c.scale(z, z);
    c.translate(-320, -200);
    dibujo.paisaje.castillo(c, 320, 290, 1, false);
    dibujo.paisaje.resplandor(c, 320, 76, 130 + Math.sin(t * 2) * 12);
    dibujo.joya(c, 320, 76 + Math.sin(t * 1.6) * 4, 38);
    c.restore();
  };
}
