/* Pone al héroe donde quedó la última vez, o en el inicio si ese lugar ya no sirve. */
{
  const { exploracion, mundo } = JUEGO;

  const sirve = (p) => p && exploracion.libre(p.x, p.y) && exploracion.alcanzable(p.x, p.y);

  exploracion.ubicarHeroe = function () {
    const guardada = JUEGO.avance().pos;
    const { x, y } = sirve(guardada) ? guardada : mundo.isla.inicio;
    mundo.heroe = { x, y, dir: 'abajo', andar: 0, vx: 0, vy: 0 };
  };
}
