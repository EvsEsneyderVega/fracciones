/* Marco embrujado. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.marco = [38, 38]; // ancho y alto del cuerpo

  dibujo.enemigos.marco = function (c, t, col) {
    const g = Math.sin(t * 3) * 0.08;
    c.save();
    c.translate(0, -20);
    c.rotate(g);
    dibujo.caja(c, -20, -21, 40, 40, 3, col, color.linea, 2.2);
    dibujo.caja(c, -14, -15, 28, 28, 1, '#fff4d9', color.linea, 1.6);
    c.save();
    c.beginPath();
    c.rect(-13, -14, 26, 26);
    c.clip();
    c.fillStyle = '#8ed4dd';
    c.fillRect(-14, -15, 28, 28);
    c.fillStyle = '#7ed36b';
    c.beginPath();
    c.arc(4, 20, 18, 0, dibujo.TAU);
    c.fill();
    c.restore();
    dibujo.ojos(c, 0, -3, 0.95);
    dibujo.cejas(c, 0, -8, 0.95);
    c.beginPath();
    c.moveTo(-5, 7);
    c.lineTo(-2, 4);
    c.lineTo(1, 7);
    c.lineTo(4, 4);
    c.strokeStyle = color.linea;
    c.lineWidth = 1.8;
    c.stroke();
    c.restore();
  };
}
