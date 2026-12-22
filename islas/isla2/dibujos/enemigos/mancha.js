/* Mancha de pintura. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.mancha = [38, 32]; // ancho y alto del cuerpo

  dibujo.enemigos.mancha = function (c, t, col) {
    const s = Math.sin(t * 5) * 1.6;
    const p = [];
    for (let i = 0; i < 18; i++) {
      const g = (i / 18) * dibujo.TAU;
      const r = (i % 2 ? 19 : 14) + Math.sin(t * 4 + i * 2) * 1.4;
      p.push([Math.cos(g) * r * 1.1, -16 - s + Math.sin(g) * r * 0.85]);
    }
    dibujo.poli(c, p, col, color.linea, 2);
    dibujo.elipse(c, 19, -35 + s, 3, 3, col, color.linea, 1.4);
    dibujo.elipse(c, -20, -31 - s, 2.2, 2.2, col, color.linea, 1.4);
    dibujo.elipse(c, 8, -23, 4, 2.6, 'rgba(255,255,255,.5)', null);
    dibujo.ojos(c, -2, -16);
    dibujo.cejas(c, -2, -21);
  };
}
