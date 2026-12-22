/* Altar de retos. Su círculo se completa al resolverlo. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.altar = function (c, x, y, t, listo) {
    dibujo.sombra(c, x, y - 1, 18);
    dibujo.caja(c, x - 16, y - 9, 32, 9, 2, color.roca);
    dibujo.caja(c, x - 11, y - 25, 22, 17, 2, color.roca2);
    const o = listo ? 0 : Math.sin(t * 2.4) * 2.5;
    // círculo partido que se completa cuando el altar está resuelto
    for (let i = 0; i < 4; i++) {
      const s = listo ? 0 : 2.4;
      const g = (i * dibujo.TAU) / 4 + dibujo.TAU / 8;
      c.beginPath();
      c.moveTo(x + Math.cos(g) * s, y - 38 + o + Math.sin(g) * s);
      c.arc(
        x + Math.cos(g) * s,
        y - 38 + o + Math.sin(g) * s,
        9,
        (i * dibujo.TAU) / 4,
        ((i + 1) * dibujo.TAU) / 4,
      );
      c.closePath();
      dibujo.forma(c, listo ? '#ffc845' : '#4cc9f0', color.linea, 1.2);
    }
  };
}
