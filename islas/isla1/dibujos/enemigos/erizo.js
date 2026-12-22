/* Erizo de piedra. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.erizo = [50, 32]; // ancho y alto del cuerpo

  dibujo.enemigos.erizo = function (c, t, col) {
    const p = Math.sin(t * 12) * 2;
    dibujo.caja(c, -12 + p, -5, 7, 5, 2, color.linea, null);
    dibujo.caja(c, 6 - p, -5, 7, 5, 2, color.linea, null);
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const g = Math.PI + (i / 16) * Math.PI;
      const r = i % 2 ? 29 : 19;
      pts.push([4 + Math.cos(g) * r, -5 + Math.sin(g) * r * 0.98]);
    }
    dibujo.poli(c, pts, color.roca2, color.linea, 2);
    c.beginPath();
    c.moveTo(12, -3);
    c.quadraticCurveTo(8, -20, -8, -20);
    c.quadraticCurveTo(-18, -16, -25, -7);
    c.quadraticCurveTo(-22, -2, 12, -3);
    dibujo.forma(c, col, color.linea, 2);
    dibujo.elipse(c, -25, -8, 3, 3, color.linea, null);
    dibujo.ojos(c, -10, -13, 0.75);
    dibujo.cejas(c, -10, -17, 0.75);
  };
}
