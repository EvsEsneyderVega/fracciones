/* Columna de templo. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.C = function (c, x, y) {
    dibujo.sombra(c, x, y - 1, 15);
    dibujo.caja(c, x - 13, y - 9, 26, 9, 2, color.roca2);
    dibujo.caja(c, x - 9, y - 42, 18, 34, 1, '#cfc6d6');
    c.fillStyle = 'rgba(43,33,64,.14)';
    c.fillRect(x + 2, y - 41, 6, 32);
    dibujo.caja(c, x - 13, y - 49, 26, 8, 2, color.roca2);
  };
}
