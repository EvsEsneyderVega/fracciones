/* Ruinas al atardecer. */
{
  const { color, combate, dibujo } = JUEGO;

  dibujo.fondos.ruinas = function (c) {
    dibujo.cieloFondo(c, '#f3b98a', '#fbe6b8');
    c.fillStyle = '#e0a27e';
    for (let i = 0; i < 6; i++) {
      const x = 30 + i * 118;
      const a = 80 + dibujo.azar(i, 3) * 110;
      c.fillRect(x, combate.SUELO - a, 30, a);
      c.fillRect(x - 7, combate.SUELO - a - 10, 44, 12);
    }
    c.fillStyle = '#cf8c70';
    for (let i = 0; i < 12; i++)
      c.fillRect(i * 58, combate.SUELO - 24 - dibujo.azar(i, 6) * 24, 52, 60);
    dibujo.pisoFondo(c, color.camino, color.roca);
  };
}
