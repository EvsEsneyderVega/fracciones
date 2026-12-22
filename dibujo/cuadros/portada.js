/* Fondo de la pantalla de título. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cuadros.portada = function (c, t) {
    dibujo.paisaje.cielo(c, '#2c2458', '#e07a7a');
    dibujo.paisaje.estrellas(c, t);
    dibujo.paisaje.resplandor(c, 482, 128, 180, 0.5);
    dibujo.paisaje.mar(c, 292, t, '#2b5f86');
    dibujo.elipse(c, 482, 308, 150, 26, '#5a8f52', color.linea, 2);
    dibujo.paisaje.castillo(c, 482, 304, 0.82, true);
    dibujo.joya(c, 482, 116 + Math.sin(t * 1.4) * 5, 44);
  };
}
