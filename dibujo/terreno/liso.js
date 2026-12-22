/* Terrenos lisos con puntitos: pasto, arena y camino. */
{
  const { color, dibujo } = JUEGO;

  const { terrenos } = dibujo;

  dibujo.terrenoLiso = function (c, { x, y, r }, fondo, puntos) {
    c.fillStyle = fondo;
    c.fillRect(x, y, dibujo.LADO, dibujo.LADO);
    c.fillStyle = puntos;
    for (let i = 0; i < 3; i++) c.fillRect(x + 3 + r(i) * 24, y + 3 + r(i + 9) * 25, 3, 1.6);
  };

  terrenos['.'] = (c, casilla) => dibujo.terrenoLiso(c, casilla, color.pasto, color.pasto2);

  terrenos[','] = function (c, casilla) {
    dibujo.terrenoLiso(c, casilla, color.arena, color.arena2);
    dibujo.bordeDePasto(c, casilla);
  };

  terrenos['-'] = function (c, casilla) {
    dibujo.terrenoLiso(c, casilla, color.camino, color.camino2);
    dibujo.bordeDePasto(c, casilla);
  };
}
