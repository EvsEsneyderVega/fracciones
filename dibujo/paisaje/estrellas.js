/* Estrellas que titilan. */
{
  const { dibujo } = JUEGO;

  dibujo.paisaje.estrellas = function (c, t) {
    c.fillStyle = '#fff4d9';
    for (let i = 0; i < 90; i++) {
      c.globalAlpha = 0.4 + 0.5 * Math.abs(Math.sin(t + i * 2));
      c.fillRect(
        dibujo.azar(i, 1) * 640,
        190 - dibujo.azar(i, 2) * (JUEGO.vertical ? 620 : 190),
        1.8,
        1.8,
      );
    }
    c.globalAlpha = 1;
  };
}
