/* Luz suave alrededor de algo. */
{
  const { dibujo } = JUEGO;

  dibujo.paisaje.resplandor = function (c, x, y, r, a = 0.6) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,240,190,${a})`);
    g.addColorStop(1, 'rgba(255,240,190,0)');
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  };
}
