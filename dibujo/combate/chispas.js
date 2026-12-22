/* Las chispas que quedan para disparar. Tiemblan si se intenta disparar sin ninguna. */
{
  const { color, combate, dibujo, pelea } = JUEGO;

  dibujo.combate.chispas = function (c) {
    const { chispas, sinChispas } = pelea.heroe;
    const temblor = sinChispas > 0 ? Math.sin(JUEGO.tiempo * 50) * 2 : 0;
    for (let i = 0; i < combate.maxChispas(); i++) {
      const x = 19 + i * 17 + temblor;
      const y = 46;
      const rombo = [
        [x - 6, y],
        [x, y - 8],
        [x + 6, y],
        [x, y + 8],
      ];
      dibujo.poli(c, rombo, i < chispas ? '#ffe07a' : 'rgba(43,33,64,.5)', color.linea, 1.6);
    }
  };
}
