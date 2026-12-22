/* Montañas y pinos nevados. */
{
  const { combate, dibujo } = JUEGO;

  dibujo.fondos.nieve = function (c, t) {
    dibujo.cieloFondo(c, '#8fb8dc', '#e9f3fb');
    for (let i = 0; i < 5; i++) {
      const x = i * 170 - 40;
      const a = 120 + dibujo.azar(i, 2) * 70;
      c.fillStyle = '#b6cbe2';
      c.beginPath();
      c.moveTo(x - 110, combate.SUELO);
      c.lineTo(x + 20, combate.SUELO - a);
      c.lineTo(x + 150, combate.SUELO);
      c.fill();
      c.fillStyle = '#f4f9ff';
      c.beginPath();
      c.moveTo(x - 22, combate.SUELO - a * 0.68);
      c.lineTo(x + 20, combate.SUELO - a);
      c.lineTo(x + 62, combate.SUELO - a * 0.68);
      c.lineTo(x + 34, combate.SUELO - a * 0.75);
      c.lineTo(x + 16, combate.SUELO - a * 0.64);
      c.fill();
    }
    for (let i = 0; i < 9; i++) {
      const x = i * 80 + dibujo.azar(i, 5) * 30;
      const a = 56 + dibujo.azar(i, 7) * 34;
      c.fillStyle = '#6f9fb0';
      for (let k = 0; k < 3; k++) {
        c.beginPath();
        c.moveTo(x - 24 + k * 6, combate.SUELO - k * a * 0.28);
        c.lineTo(x, combate.SUELO - a * 0.5 - k * a * 0.25);
        c.lineTo(x + 24 - k * 6, combate.SUELO - k * a * 0.28);
        c.fill();
      }
    }
    c.fillStyle = '#fff';
    for (let i = 0; i < 40; i++) {
      const y = ((dibujo.azar(i, 3) * 700 + t * (26 + dibujo.azar(i, 4) * 26)) % 700) - 400;
      c.beginPath();
      c.arc(dibujo.azar(i, 1) * 640 + Math.sin(t + i) * 10, y, 1.8, 0, dibujo.TAU);
      c.fill();
    }
    dibujo.pisoFondo(c, '#f4f9ff', '#93aac9');
  };
}
