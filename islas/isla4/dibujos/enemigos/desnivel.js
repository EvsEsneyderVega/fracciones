/* Don Desnivel, jefe de la isla. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.desnivel = [66, 88]; // ancho y alto del cuerpo

  dibujo.enemigos.desnivel = function (c, t, col) {
    // una balanza gigante con mal genio
    const g = Math.sin(t * 1.8) * 0.22;
    dibujo.caja(c, -30, -10, 60, 10, 3, col, color.linea, 2.4);
    dibujo.poli(
      c,
      [
        [-7, -10],
        [7, -10],
        [5, -82],
        [-5, -82],
      ],
      col,
      color.linea,
      2.2,
    );
    c.save();
    c.translate(0, -84);
    c.rotate(g);
    dibujo.caja(c, -46, -4, 92, 8, 3, col, color.linea, 2.2);
    c.restore();
    for (const k of [-1, 1]) {
      const x = k * 43 * Math.cos(g);
      const y = -84 + k * 43 * Math.sin(g);
      c.strokeStyle = color.linea;
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(x - 15, y + 28);
      c.lineTo(x, y);
      c.lineTo(x + 15, y + 28);
      c.stroke();
      c.beginPath();
      c.arc(x, y + 28, 17, 0, Math.PI);
      c.closePath();
      dibujo.forma(c, k < 0 ? '#ff5d73' : '#4cc9d8', color.linea, 2.2);
    }
    dibujo.elipse(c, 0, -52, 20, 19, '#fff4d9', color.linea, 2.4);
    dibujo.ojos(c, -2, -54, 1.3);
    dibujo.cejas(c, -2, -62, 1.3);
    c.beginPath();
    c.moveTo(-10, -41);
    c.quadraticCurveTo(-2, -46, 6, -40);
    c.strokeStyle = color.linea;
    c.lineWidth = 2.2;
    c.stroke();
  };
}
