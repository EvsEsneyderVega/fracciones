/* Los fragmentos caen en ocho islas. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cuadros.islas = function (c, t) {
    dibujo.paisaje.cielo(c, '#2c2458', '#b75c7c');
    dibujo.paisaje.estrellas(c, t);
    dibujo.paisaje.mar(c, 150, t, '#2b5f86');
    const p = [
      [90, 190],
      [205, 235],
      [330, 185],
      [455, 232],
      [570, 188],
      [120, 290],
      [320, 292],
      [520, 290],
    ];
    let acum = 0;
    p.forEach(([x, y], i) => dibujo.paisaje.isla(c, x, y, 40 + (i % 3) * 6, i));
    p.forEach(([x, y], i) => {
      const e = JUEGO.limitar(t * 0.8 - i * 0.12, 0, 1);
      const fx = 320 + (x - 320) * e;
      const fy = 60 + (y - 74) * e - Math.sin(e * Math.PI) * 50;
      const m = JUEGO.datos.joya.fragmentos[i];
      const a = -Math.PI / 2 - m * 0.26;
      c.save();
      c.translate(fx, fy);
      c.rotate((1 - e) * 5);
      dibujo.poli(
        c,
        [
          [0, 13],
          [Math.cos(a) * 28, 13 + Math.sin(a) * 28],
          [Math.cos(Math.PI - a) * 28, 13 + Math.sin(a) * 28],
        ],
        color.joya[i],
        color.linea,
        1.8,
      );
      c.restore();
      acum += m;
    });
  };
}
