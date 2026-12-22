/* Fondo del mapa: el mar y la ruta de puntos que une las islas. */
{
  const { color, dibujo } = JUEGO;

  dibujo.viaje.mar = function (c, t) {
    c.fillStyle = color.agua;
    c.fillRect(0, 0, JUEGO.ANCHO, JUEGO.ALTO);
    c.strokeStyle = color.agua2;
    c.lineWidth = 1.6;
    c.lineCap = 'round';
    for (let i = 0; i < 70; i++) {
      const x = dibujo.azar(i, 1) * JUEGO.ANCHO + Math.sin(t + i) * 4;
      const y = dibujo.azar(i, 2) * JUEGO.ALTO;
      c.beginPath();
      c.arc(x, y, 6, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
    }
  };

  dibujo.viaje.ruta = function (c) {
    c.setLineDash([3, 9]);
    c.strokeStyle = color.espuma;
    c.lineWidth = 2.4;
    c.beginPath();
    JUEGO.datos.mapa.forEach((_, i) => c.lineTo(...JUEGO.viaje.punto(i)));
    c.stroke();
    c.setLineDash([]);
  };
}
