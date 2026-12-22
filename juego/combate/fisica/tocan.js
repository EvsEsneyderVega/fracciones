/* ¿Un círculo toca la caja de un cuerpo? */
{
  const { combate } = JUEGO;

  combate.tocan = (x, y, r, o, w, a) =>
    Math.abs(x - o.x) < w / 2 + r && y + r > o.y - a && y - r < o.y;
}
