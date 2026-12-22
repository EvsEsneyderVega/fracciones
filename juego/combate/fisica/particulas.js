/* Pedacitos que saltan con cada golpe. */
{
  const { combate, pelea } = JUEGO;

  combate.entre = (a, b) => a + Math.random() * (b - a);
  combate.explotar = function (x, y, col, n = 14) {
    for (let i = 0; i < n; i++)
      pelea.particulas.push({
        x,
        y,
        vx: combate.entre(-170, 170),
        vy: combate.entre(-260, 30),
        t: combate.entre(0.4, 0.9),
        col,
        g: combate.entre(0, 6),
        r: combate.entre(4, 9),
      });
  };
}
