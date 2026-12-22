/* Cielo y piso que comparten todos los fondos. */
{
  const { color, combate, dibujo } = JUEGO;

  dibujo.cieloFondo = (c, a, b) => {
    const g = c.createLinearGradient(0, 0, 0, combate.SUELO);
    g.addColorStop(0, a);
    g.addColorStop(1, b);
    c.fillStyle = g;
    c.fillRect(-300, -1500, 1240, 1500 + combate.SUELO + 40);
  };
  dibujo.pisoFondo = (c, a, b) => {
    c.fillStyle = b;
    c.fillRect(-300, combate.SUELO, 1240, 1500);
    c.fillStyle = a;
    c.fillRect(-300, combate.SUELO, 1240, 13);
    c.strokeStyle = color.linea;
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-300, combate.SUELO);
    c.lineTo(940, combate.SUELO);
    c.stroke();
  };
}
