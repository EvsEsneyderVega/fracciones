/* La vida del enemigo como figura, para leer la fracción. */
{
  const { color, combate, dibujo, pelea } = JUEGO;

  dibujo.combate.figuraVida = function (c, x, y) {
    const { enemigo } = pelea;
    const n = enemigo.max;
    const tono = (i) =>
      combate.hayQueLlenar()
        ? enemigo.orden.indexOf(i) < enemigo.max - enemigo.vida
          ? '#4cc9d8'
          : '#fff4d9'
        : enemigo.orden.indexOf(i) < enemigo.vida
          ? '#ff5d73'
          : '#fff4d9';
    const r = 23;
    if (pelea.ficha.vidaComo === 'circulo')
      for (let i = 0; i < n; i++) {
        const g = -Math.PI / 2;
        c.beginPath();
        c.moveTo(x, y);
        c.arc(x, y, r, g + (i * dibujo.TAU) / n, g + ((i + 1) * dibujo.TAU) / n);
        c.closePath();
        dibujo.forma(c, tono(i), color.linea, 2);
      }
    else if (pelea.ficha.vidaComo === 'cuadro')
      for (let i = 0; i < n; i++) {
        const k = 2;
        const f = Math.ceil(n / k);
        dibujo.caja(
          c,
          x - r + ((i % k) * 2 * r) / k,
          y - r + (Math.floor(i / k) * 2 * r) / f,
          (2 * r) / k,
          (2 * r) / f,
          0,
          tono(i),
          color.linea,
          2,
        );
      }
    else
      for (let i = 0; i < n; i++)
        dibujo.caja(c, x - 80 + (i * 160) / n, y - 14, 160 / n, 28, 0, tono(i), color.linea, 2);
  };
}
