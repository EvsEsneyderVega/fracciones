/* Cueva de cristales. */
{
  const { combate, dibujo } = JUEGO;

  dibujo.fondos.cueva = function (c, t) {
    dibujo.cieloFondo(c, '#1f1c3d', '#4a4a80');
    c.fillStyle = '#2f2c58';
    for (let i = 0; i < 12; i++) {
      const x = i * 58 + dibujo.azar(i, 1) * 20;
      const a = 40 + dibujo.azar(i, 2) * 70;
      c.beginPath();
      c.moveTo(x - 22, -10);
      c.lineTo(x, a);
      c.lineTo(x + 22, -10);
      c.fill();
    }
    if (JUEGO.vertical) c.fillRect(-300, -1500, 1240, 1492);
    for (let i = 0; i < 8; i++) {
      const x = 40 + i * 82;
      const a = 24 + dibujo.azar(i, 6) * 40;
      c.fillStyle = ['#4cc9f0', '#7a6fd0', '#33bfa6'][i % 3];
      c.globalAlpha = 0.55 + Math.sin(t * 2 + i) * 0.15;
      for (const k of [-9, 0, 9]) {
        c.beginPath();
        c.moveTo(x + k - 5, combate.SUELO);
        c.lineTo(x + k * 1.6, combate.SUELO - a + Math.abs(k) * 1.6);
        c.lineTo(x + k + 5, combate.SUELO);
        c.fill();
      }
      c.globalAlpha = 1;
    }
    dibujo.pisoFondo(c, '#8d97b8', '#3b3f6b');
  };
}
