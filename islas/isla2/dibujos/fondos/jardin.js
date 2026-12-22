/* Jardín de flores gigantes. */
{
  const { color, combate, dibujo } = JUEGO;

  dibujo.fondos.jardin = function (c) {
    dibujo.cieloFondo(c, '#ffd3c4', '#fff3d6');
    [
      ['#f2a7a0', 70, 0],
      ['#e9886f', 40, 60],
    ].forEach(([k, a, m]) => {
      c.fillStyle = k;
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.ellipse(
          i * 150 - 30 + m,
          combate.SUELO + 20,
          120,
          a + 40 + dibujo.azar(i, a) * 30,
          0,
          Math.PI,
          dibujo.TAU,
        );
        c.fill();
      }
    });
    for (let i = 0; i < 7; i++) {
      const x = 30 + i * 98;
      const y = combate.SUELO - 46 - dibujo.azar(i, 2) * 26;
      c.fillStyle = '#7a5470';
      c.fillRect(x - 2, y, 4, combate.SUELO - y);
      c.fillStyle = color.joya[(i * 3) % 8];
      for (let k = 0; k < 5; k++) {
        c.beginPath();
        c.arc(
          x + Math.cos((k * dibujo.TAU) / 5) * 9,
          y + Math.sin((k * dibujo.TAU) / 5) * 9,
          7,
          0,
          dibujo.TAU,
        );
        c.fill();
      }
      c.fillStyle = '#fff4d9';
      c.beginPath();
      c.arc(x, y, 6, 0, dibujo.TAU);
      c.fill();
    }
    dibujo.pisoFondo(c, color.pasto, color.tronco);
  };
}
