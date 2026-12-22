/* Una isla a lo lejos. */
{
  const { color, dibujo } = JUEGO;

  dibujo.paisaje.isla = function (c, x, y, a, i) {
    dibujo.elipse(c, x, y, a, a * 0.26, color.arena, color.linea, 1.6);
    dibujo.elipse(
      c,
      x,
      y - a * 0.1,
      a * 0.7,
      a * 0.2,
      [color.pasto, '#e6a15c', '#8fc9e8', '#c39bd8'][i % 4],
      color.linea,
      1.4,
    );
  };
}
