/* El héroe vuela de un hongo saltarín a otro. */
{
  const { exploracion, mundo } = JUEGO;

  function direccion({ x0, y0, x1, y1 }) {
    if (x1 > x0 + 20) return 'der';
    if (x1 < x0 - 20) return 'izq';
    return y1 > y0 ? 'abajo' : 'arriba';
  }

  exploracion.volar = function (dt) {
    const { heroe } = mundo;
    const s = heroe.salto;
    s.t = Math.min(1, s.t + dt / 0.8);
    heroe.x = s.x0 + (s.x1 - s.x0) * s.t;
    heroe.y = s.y0 + (s.y1 - s.y0) * s.t;
    heroe.dir = direccion(s);
    mundo.cerca = null;
    if (s.t < 1) return;
    heroe.salto = null;
    heroe.vx = heroe.vy = 0;
    exploracion.guardarPosicion();
  };
}
