/* Bosque. */
{
  const { color, combate, dibujo } = JUEGO;

  dibujo.fondos.bosque = function (c) {
    dibujo.cieloFondo(c, '#8fd0d6', '#d9efc0');
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < 9 + k * 2; i++) {
        const x = i * (76 - k * 12) + dibujo.azar(i, k) * 30 - 10;
        const a = 90 + dibujo.azar(i, k + 4) * 60;
        c.fillStyle = k ? '#6fae78' : '#a3d1a0';
        c.fillRect(x - 5, combate.SUELO - a, 10, a);
        c.beginPath();
        c.arc(x, combate.SUELO - a, 34 + dibujo.azar(i, 8) * 16, 0, dibujo.TAU);
        c.fill();
      }
    dibujo.pisoFondo(c, color.pasto, color.tronco);
  };
}
