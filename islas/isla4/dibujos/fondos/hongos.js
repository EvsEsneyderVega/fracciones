/* Bosque de hongos. */
{
  const { color, combate, dibujo } = JUEGO;

  dibujo.fondos.hongos = function (c) {
    dibujo.cieloFondo(c, '#5c4a94', '#f0b7c4');
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < 7; i++) {
        const x = i * 104 - 20 + k * 50 + dibujo.azar(i, k) * 24;
        const a = (k ? 70 : 130) + dibujo.azar(i, k + 3) * 50;
        const w = k ? 40 : 58;
        c.fillStyle = k ? '#b98fc4' : '#8f73b5';
        c.fillRect(x - 7, combate.SUELO - a, 14, a);
        c.beginPath();
        c.moveTo(x - w, combate.SUELO - a + 8);
        c.bezierCurveTo(
          x - w * 0.9,
          combate.SUELO - a - w,
          x + w * 0.9,
          combate.SUELO - a - w,
          x + w,
          combate.SUELO - a + 8,
        );
        c.quadraticCurveTo(x, combate.SUELO - a + 20, x - w, combate.SUELO - a + 8);
        c.fill();
        c.fillStyle = 'rgba(255,244,217,.35)';
        for (const [m, n, r] of [
          [-0.4, -0.3, 6],
          [0.15, -0.52, 7],
          [0.5, -0.18, 5],
        ]) {
          c.beginPath();
          c.arc(x + w * m, combate.SUELO - a + w * n, r, 0, dibujo.TAU);
          c.fill();
        }
      }
    dibujo.pisoFondo(c, color.pasto, '#8a5f8f');
  };
}
