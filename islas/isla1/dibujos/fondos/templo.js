/* Interior del templo. */
{
  const { color, combate, dibujo } = JUEGO;

  dibujo.fondos.templo = function (c, t) {
    dibujo.cieloFondo(c, '#3b3160', '#6a5a8f');
    for (let i = 0; i < 5; i++) {
      const x = 40 + i * 132;
      c.fillStyle = '#54477c';
      c.fillRect(x, 40, 34, combate.SUELO);
      c.fillStyle = '#7a6ba3';
      c.fillRect(x - 8, 40, 50, 12);
      c.fillStyle = `rgba(255,224,122,${0.12 + Math.sin(t * 6 + i) * 0.03})`;
      c.beginPath();
      c.arc(x + 83, 130, 34, 0, dibujo.TAU);
      c.fill();
      dibujo.elipse(c, x + 83, 134, 5, 9, '#ffb347', null);
      dibujo.caja(c, x + 79, 143, 8, 18, 2, color.tronco, color.linea, 1.4);
    }
    dibujo.pisoFondo(c, color.piso, color.roca3);
  };
}
