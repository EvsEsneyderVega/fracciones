/* Pasto con adornos: flores y charcos de pintura. */
{
  const { color, dibujo } = JUEGO;

  const { terrenos } = dibujo;
  const PETALOS = ['#ff8fa3', '#fff4d9', '#c26be8'];

  terrenos.f = function (c, casilla) {
    const { x, y, r } = casilla;
    terrenos['.'](c, casilla);
    PETALOS.forEach((petalo, i) => {
      const fx = x + 7 + i * 9;
      const fy = y + 9 + r(i) * 14;
      dibujo.elipse(c, fx, fy, 3.4, 3.4, petalo, color.linea, 1);
      dibujo.elipse(c, fx, fy, 1.2, 1.2, color.joya[2], null);
    });
  };

  terrenos.u = function (c, casilla) {
    const { x, y, r } = casilla;
    const pintura = color.joya[Math.floor(r(5) * 8)];
    terrenos['.'](c, casilla);
    dibujo.elipse(c, x + 15, y + 17, 11, 7, pintura, color.linea, 1.2);
    dibujo.elipse(c, x + 26, y + 11, 3, 2, pintura, color.linea, 1);
    dibujo.elipse(c, x + 12, y + 15, 4, 1.6, 'rgba(255,255,255,.5)', null);
  };
}
