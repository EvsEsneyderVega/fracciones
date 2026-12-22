/* Fogata. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.fogata = function (c, x, y, t) {
    dibujo.sombra(c, x, y - 2, 15);
    c.save();
    c.translate(x, y - 5);
    c.rotate(0.35);
    dibujo.caja(c, -13, -3, 26, 6, 2, color.tronco);
    c.rotate(-0.7);
    dibujo.caja(c, -13, -3, 26, 6, 2, color.tronco);
    c.restore();
    const h = Math.sin(t * 9) * 2;
    c.beginPath();
    c.moveTo(x - 9, y - 7);
    c.quadraticCurveTo(x - 9, y - 19, x + h, y - 32 - h);
    c.quadraticCurveTo(x + 11, y - 17, x + 9, y - 7);
    c.closePath();
    dibujo.forma(c, '#ff8f5a');
    dibujo.elipse(c, x, y - 11, 4, 6, '#ffe07a', null);
  };
}
