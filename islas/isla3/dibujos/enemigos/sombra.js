/* Sombra hueca. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.sombra = [32, 44]; // ancho y alto del cuerpo

  dibujo.enemigos.sombra = function (c, t, col) {
    const p = [[-16, 0]];
    for (let i = 0; i <= 6; i++)
      p.push([-16 + i * 5.3, (i % 2 ? -6 : 0) + Math.sin(t * 5 + i) * 1.5]);
    p.push([17, -26], [10, -42], [-1, -47], [-12, -42], [-17, -26]);
    dibujo.poli(c, p, col, color.linea, 2);
    dibujo.elipse(c, 2, -15, 7, 7, '#d8d2f5', color.linea, 1.6);
    dibujo.ojos(c, -2, -31, 1.05);
    dibujo.cejas(c, -2, -37, 1.05);
  };
}
