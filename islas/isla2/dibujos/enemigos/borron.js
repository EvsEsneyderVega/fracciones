/* Gran Borrón, jefe de la isla. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.borron = [80, 74]; // ancho y alto del cuerpo

  dibujo.enemigos.borron = function (c, t, col) {
    const p = [];
    for (let i = 0; i <= 14; i++) {
      const g = Math.PI + (i / 14) * Math.PI;
      const r = i % 2 ? 50 : 42;
      p.push([Math.cos(g) * r, -2 + Math.sin(g) * (r + 34 + Math.sin(t * 3 + i) * 3)]);
    }
    dibujo.poli(c, p, col, color.linea, 2.6);
    [
      [-24, -20, 0],
      [20, -28, 1],
      [2, -10, 2],
      [-8, -70, 5],
    ].forEach(([x, y, k]) =>
      dibujo.elipse(c, x, y + Math.sin(t * 2 + k) * 2, 7, 5, color.joya[k], color.linea, 1.4),
    );
    dibujo.ojos(c, -4, -50, 1.9);
    dibujo.cejas(c, -4, -60, 1.9);
    c.beginPath();
    c.moveTo(-20, -32);
    for (let i = 1; i < 7; i++) c.lineTo(-20 + i * 5.4, -32 + (i % 2 ? 5 : 0));
    c.strokeStyle = '#fff4d9';
    c.lineWidth = 2.4;
    c.stroke();
  };
}
