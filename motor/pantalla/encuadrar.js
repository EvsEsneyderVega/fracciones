/* En vertical, muestra un pedazo de una escena de 640 x 360 llenando la pantalla.
   centro y ancho: qué parte se ve.  suelo: qué altura de la escena queda en "donde" (0 arriba, 1 abajo) */
JUEGO.encuadrar = function (c, { centro, ancho, suelo, donde }, dibujar) {
  c.save();
  if (JUEGO.vertical) {
    const z = JUEGO.ANCHO / ancho;
    c.translate(JUEGO.ANCHO / 2, JUEGO.ALTO * donde);
    c.scale(z, z);
    c.translate(-centro, -suelo);
  }
  dibujar();
  c.restore();
};
