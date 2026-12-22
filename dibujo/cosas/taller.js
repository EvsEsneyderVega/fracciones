/* Mesa del taller, con toldo de rayas. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.taller = function (c, x, y) {
    // mesa de trabajo con toldo y un círculo partido
    dibujo.sombra(c, x, y - 1, 20);
    for (const k of [-16, 13])
      dibujo.caja(c, x + k, y - 44, 3.5, 44, 1, color.tronco, color.linea, 1.3);
    dibujo.caja(c, x - 18, y - 17, 36, 7, 2, '#c99358');
    dibujo.caja(c, x - 14, y - 10, 28, 8, 1, color.tronco);
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(x, y - 24);
      c.arc(x, y - 24, 6.5, (i * dibujo.TAU) / 4, ((i + 1) * dibujo.TAU) / 4);
      c.closePath();
      dibujo.forma(c, i < 3 ? '#ffc845' : '#fff4d9', color.linea, 1.1);
    }
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(x - 20 + i * 10, y - 38);
      c.lineTo(x - 17 + i * 8.5, y - 54);
      c.lineTo(x - 8.5 + i * 8.5, y - 54);
      c.lineTo(x - 10 + i * 10, y - 38);
      c.arc(x - 15 + i * 10, y - 38, 5, 0, Math.PI);
      c.closePath();
      dibujo.forma(c, i % 2 ? '#fff4d9' : '#4cc9d8', color.linea, 1.3);
    }
  };
}
