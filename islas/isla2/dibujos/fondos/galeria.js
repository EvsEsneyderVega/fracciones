/* Galería de cuadros. */
{
  const { color, combate, dibujo } = JUEGO;

  dibujo.fondos.galeria = function (c) {
    dibujo.cieloFondo(c, '#6b5a9c', '#a796c9');
    c.fillStyle = '#54447f';
    c.fillRect(-300, combate.SUELO - 34, 1240, 34);
    for (let i = 0; i < 5; i++) {
      const x = 26 + i * 126;
      const y = 92 + (i % 2) * 22;
      c.fillStyle = '#dcae3f';
      c.fillRect(x, y, 84, 74);
      c.fillStyle = '#d9d3e2';
      c.fillRect(x + 7, y + 7, 70, 60);
      c.globalAlpha = 0.55;
      if (i % 2)
        for (let k = 0; k < 3; k++) {
          c.fillStyle = color.joya[(i + k * 2) % 8];
          c.fillRect(x + 7 + k * 23.3, y + 7, 23.3, 60);
        }
      else {
        c.fillStyle = color.joya[i + 2];
        c.beginPath();
        c.moveTo(x + 42, y + 37);
        c.arc(x + 42, y + 37, 24, 0, Math.PI * 1.5);
        c.fill();
      }
      c.globalAlpha = 1;
    }
    dibujo.pisoFondo(c, color.piso, color.roca3);
  };
}
