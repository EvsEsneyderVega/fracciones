/* Escudo, mareo y la bolita que anuncia un disparo. */
{
  const { color, combate, dibujo, pelea } = JUEGO;

  dibujo.combate.avisos = function (c, t) {
    const { enemigo, ficha } = pelea;
    if (pelea.estado !== 'pelea') return;
    const [w, a] = combate.cajaEnemigo();
    const y = enemigo.y - a / 2;
    if (enemigo.escudo > 0) {
      c.globalAlpha = Math.min(1, enemigo.escudo * 5);
      dibujo.elipse(c, enemigo.x, y, w * 0.78, a * 0.74, 'rgba(120,215,232,.5)', color.linea, 4.5);
      dibujo.elipse(c, enemigo.x, y, w * 0.78, a * 0.74, null, '#a5f0fa', 2.4);
      c.globalAlpha = 1;
    }
    if (combate.mareado())
      for (let i = 0; i < 3; i++) {
        const g = t * 4 + i * 2.1;
        const x = enemigo.x + Math.cos(g) * 20;
        const q = enemigo.y - a - 8 + Math.sin(g) * 5;
        dibujo.poli(
          c,
          [
            [x, q - 6],
            [x + 5, q],
            [x, q + 6],
            [x - 5, q],
          ],
          '#ffe07a',
          color.linea,
          1.4,
        );
      }
    if (ficha.dispara && !combate.mareado() && enemigo.tiro < 0.5) {
      const r = 9 * (1 - Math.max(0, enemigo.tiro) / 0.5);
      dibujo.elipse(
        c,
        enemigo.x + Math.sign(pelea.heroe.x - enemigo.x) * w * 0.5,
        enemigo.y - 30 * ficha.tamano,
        r,
        r,
        ficha.color,
        color.linea,
        2,
      );
    }
  };
}
