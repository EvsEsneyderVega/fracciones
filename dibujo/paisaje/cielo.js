/* Cielo degradado. */
{
  const { dibujo } = JUEGO;

  dibujo.paisaje.cielo = function (c, a, b) {
    const g = c.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    c.fillStyle = g;
    c.fillRect(-700, -1500, 2040, 3000);
  };
}
