/* La palabra que flota sobre lo que se puede usar. */
{
  const { color, dibujo } = JUEGO;

  const ALTURA = {
    cofre: 44,
    altar: 60,
    barco: 66,
    taller: 62,
    mural: 62,
    resorte: 48,
    R: 40,
    B: 34,
  };

  dibujo.exploracion.burbuja = function (c, t, cosa) {
    const palabra = JUEGO.exploracion.palabra(cosa);
    const y = cosa.y - (ALTURA[cosa.tipo] || 46) + Math.sin(t * 5) * 2;
    const ancho = palabra.length * 6.4 + 16;
    dibujo.caja(c, cosa.x - ancho / 2, y - 9, ancho, 18, 9, '#fff4d9', color.linea, 1.8);
    dibujo.texto(c, palabra, cosa.x, y + 0.5, { tam: 11, color: color.linea, borde: null });
  };
}
