/* Torre de engranajes. */
{
  const { color, combate, dibujo } = JUEGO;

  dibujo.fondos.torre = function (c, t) {
    dibujo.cieloFondo(c, '#4a2f55', '#b06a5c');
    for (let i = 0; i < 5; i++) {
      const x = 60 + i * 130;
      const y = 120 + (i % 2) * 40;
      const r = 38 + (i % 3) * 10;
      c.save();
      c.translate(x, y);
      c.rotate(t * (i % 2 ? 0.3 : -0.3));
      c.fillStyle = 'rgba(255,200,69,.28)';
      for (let k = 0; k < 8; k++) {
        c.rotate(dibujo.TAU / 8);
        c.fillRect(-6, -r - 8, 12, 14);
      }
      c.beginPath();
      c.arc(0, 0, r, 0, dibujo.TAU);
      c.arc(0, 0, r * 0.45, 0, dibujo.TAU, true);
      c.fill();
      c.restore();
    }
    c.fillStyle = 'rgba(43,33,64,.35)';
    for (let i = 0; i < 12; i++) c.fillRect(i * 58 + (i % 2) * 6, combate.SUELO - 40, 50, 18);
    for (let i = 0; i < 12; i++) c.fillRect(i * 58 - 24, combate.SUELO - 19, 50, 18);
    dibujo.pisoFondo(c, color.piso, color.roca3);
  };
}
