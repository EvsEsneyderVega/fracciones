/* Una isla del mapa. Encima lleva una marca si está completa, su fragmento si falta o nubes si no existe. */
{
  const { color, dibujo, viaje } = JUEGO;

  function marcaCompleta(c, x, y, r) {
    c.beginPath();
    c.arc(x, y - r * 0.62, r * 0.3, 0, dibujo.TAU);
    dibujo.forma(c, '#7ed36b');
    c.beginPath();
    c.moveTo(x - r * 0.14, y - r * 0.62);
    c.lineTo(x - r * 0.03, y - r * 0.5);
    c.lineTo(x + r * 0.15, y - r * 0.76);
    c.strokeStyle = '#fff';
    c.lineWidth = r * 0.09;
    c.stroke();
  }

  function fragmento(c, x, y, r, i) {
    const punta = [
      [x, y - r * 0.3],
      [x - r * 0.2, y - r * 0.95],
      [x + r * 0.2, y - r * 0.95],
    ];
    dibujo.poli(c, punta, color.joya[i], color.linea, 1.8);
  }

  function nubes(c, t, x, y, r, i) {
    for (let k = 0; k < 4; k++) {
      const nx = x + (k - 1.5) * r * 0.5 + Math.sin(t * 0.8 + k + i) * 2;
      const ny = y - r * (0.12 + (k % 2) * 0.22);
      dibujo.elipse(c, nx, ny, r * 0.42, r * 0.28, 'rgba(255,250,240,.86)', null);
    }
  }

  dibujo.viaje.isla = function (c, t, i, r) {
    const [x, y] = viaje.punto(i);
    dibujo.elipse(c, x, y + r * 0.12, r, r * 0.5, color.arena, color.linea, 1.8);
    dibujo.elipse(
      c,
      x,
      y - r * 0.02,
      r * 0.74,
      r * 0.34,
      JUEGO.datos.mapa[i].color,
      color.linea,
      1.6,
    );
    if (viaje.completa(i)) marcaCompleta(c, x, y, r);
    else if (viaje.existe(i)) fragmento(c, x, y, r, i);
    else nubes(c, t, x, y, r, i);
  };
}
