/* El pasto se asoma sobre la arena, el camino y el hielo. */
{
  const { color, dibujo } = JUEGO;

  dibujo.bordeDePasto = function (c, { x, y, r, juntoAlPasto }) {
    c.fillStyle = color.pasto;
    c.beginPath();
    for (let i = 0; i < 4; i++) {
      const k = 4 + i * 8;
      const m = 2.5 + r(i + 20) * 3.5;
      if (juntoAlPasto(0, -1)) {
        c.moveTo(x + k, y);
        c.ellipse(x + k, y, 5, m, 0, 0, dibujo.TAU);
      }
      if (juntoAlPasto(0, 1)) {
        c.moveTo(x + k, y + 32);
        c.ellipse(x + k, y + 32, 5, m, 0, Math.PI, dibujo.TAU);
      }
      if (juntoAlPasto(-1, 0)) {
        c.moveTo(x, y + k);
        c.ellipse(x, y + k, m, 5, 0, -Math.PI / 2, Math.PI / 2);
      }
      if (juntoAlPasto(1, 0)) {
        c.moveTo(x + 32, y + k);
        c.ellipse(x + 32, y + k, m, 5, 0, Math.PI / 2, Math.PI * 1.5);
      }
    }
    c.fill();
  };
}
