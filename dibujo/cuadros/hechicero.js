/* Llega Quebranto. */
{
  const { dibujo } = JUEGO;

  dibujo.cuadros.hechicero = function (c, t) {
    dibujo.paisaje.cielo(c, '#1d1638', '#57356b');
    dibujo.paisaje.estrellas(c, t);
    if (Math.sin(t * 2.3) > 0.93) {
      c.fillStyle = 'rgba(200,255,90,.25)';
      c.fillRect(-700, -1500, 2040, 3000);
    }
    dibujo.paisaje.castillo(c, 470, 330, 0.78, true);
    dibujo.paisaje.resplandor(c, 470, 150, 80);
    dibujo.joya(c, 470, 150, 28);
    const e = Math.min(1, t / 1.6);
    dibujo.hechicero(c, -60 + 230 * (1 - (1 - e) ** 3), 250, t, 1.7);
  };
}
