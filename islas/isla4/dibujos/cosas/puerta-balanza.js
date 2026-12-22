/* Puerta con una balanza torcida. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.balanza = function (c, x, y, t, listo) {
    // puerta con una balanza: torcida si está cerrada
    const g = listo ? 0 : 0.3 + Math.sin(t * 2) * 0.05;
    if (!listo) {
      dibujo.sombra(c, x, y - 1, 18);
      dibujo.caja(c, x - 17, y - 50, 34, 49, 3, color.roca2, color.linea, 2);
      dibujo.caja(c, x - 13, y - 46, 26, 41, 2, '#ecdcb9', color.linea, 1.2);
    } else {
      for (const k of [-19, 13])
        dibujo.caja(c, x + k, y - 50, 6, 49, 1, color.roca2, color.linea, 1.6);
      dibujo.caja(c, x - 21, y - 58, 42, 9, 2, color.roca2, color.linea, 1.6);
    }
    c.save();
    c.translate(x, y - (listo ? 62 : 32));
    const k = listo ? 0.7 : 1;
    c.scale(k, k);
    dibujo.caja(c, -1.6, -4, 3.2, 22, 1, '#dc9f1d', color.linea, 1);
    c.rotate(g);
    dibujo.caja(c, -12, -6, 24, 3, 1, '#dc9f1d', color.linea, 1);
    for (const m of [-11, 11]) {
      c.beginPath();
      c.arc(m, 3, 5, 0, Math.PI);
      c.closePath();
      dibujo.forma(c, '#ffc845', color.linea, 1);
    }
    c.restore();
  };
}
