/* Cofre abierto o cerrado. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.cofre = function (c, x, y, t, abierto, tono = '#b9773f', grande = false) {
    c.save();
    c.translate(x, y);
    if (grande) c.scale(1.35, 1.35);
    dibujo.sombra(c, 0, -1, 16);
    if (abierto) {
      dibujo.caja(c, -14, -29, 28, 13, [6, 6, 0, 0], color.roca3);
      dibujo.caja(c, -14, -17, 28, 16, 2, tono);
      c.fillStyle = color.linea;
      c.fillRect(-11, -16, 22, 4);
    } else {
      dibujo.caja(c, -14, -16, 28, 15, 2, tono);
      dibujo.caja(c, -14, -25, 28, 11, [7, 7, 1, 1], tono);
      dibujo.caja(c, -4, -18, 8, 9, 2, '#ffc845');
      dibujo.elipse(c, 0, -14.5, 1.4, 1.8, color.linea, null);
    }
    c.restore();
  };
}
