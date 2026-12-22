/* La Joya se rompe. */
{
  const { dibujo, intro } = JUEGO;

  dibujo.cuadros.ruptura = function (c, t) {
    const g = Math.max(0, t - 1.1);
    const tiembla = g > 0 && g < 0.6 ? Math.sin(t * 90) * 5 : 0;
    c.save();
    c.translate(tiembla, 0);
    dibujo.paisaje.cielo(c, '#1d1638', '#6b2f63');
    dibujo.hechicero(c, 110, 280, t, 1.5);
    if (t > 0.5 && g < 0.5) {
      c.strokeStyle = '#c8ff5a';
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(176, 142);
      for (let i = 1; i < 8; i++)
        c.lineTo(176 + i * 30, 142 + (dibujo.azar(i, Math.floor(t * 20)) - 0.5) * 34 + i * 2);
      c.stroke();
    }
    dibujo.paisaje.resplandor(c, 420, 160, 150);
    dibujo.joya(c, 420, 160, 74, { separar: Math.min(60, g * 70), giro: Math.min(0.5, g * 0.5) });
    if (g > 0 && g < 0.25) {
      c.fillStyle = `rgba(255,255,255,${1 - g * 4})`;
      c.fillRect(-700, -1500, 2040, 3000);
    }
    c.restore();
    if (g > 0 && !intro.sono) {
      intro.sono = true;
      JUEGO.audio.sonar('romper');
    }
  };
}
