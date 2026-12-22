/* La Joya Entera, con los fragmentos que ya se tienen. */
{
  const { color, dibujo } = JUEGO;

  dibujo.joya = function (c, x, y, r, { tengo = null, separar = 0, giro = 0 } = {}) {
    const { partes, fragmentos } = JUEGO.datos.joya;
    let acum = 0;
    fragmentos.forEach((n, i) => {
      const a = (acum / partes) * dibujo.TAU - Math.PI / 2;
      const b = ((acum + n) / partes) * dibujo.TAU - Math.PI / 2;
      acum += n;
      const m = (a + b) / 2;
      const esta = !tengo || tengo.includes(i + 1);
      c.save();
      c.translate(x + Math.cos(m) * separar, y + Math.sin(m) * separar);
      c.rotate(giro * (i % 2 ? 1 : -1));
      const punto = (g, k) => [Math.cos(g) * r * k, Math.sin(g) * r * k];
      const p = [[0, 0], punto(a, 1)];
      for (let k = 1; k <= n; k++) p.push(punto(a + ((b - a) * k) / n, 1));
      if (!esta) c.setLineDash([4, 4]);
      dibujo.poli(
        c,
        p,
        esta ? color.joya[i] : 'rgba(43,33,64,.1)',
        esta ? color.linea : 'rgba(43,33,64,.45)',
        esta ? 2 : 1.4,
      );
      c.setLineDash([]);
      if (esta) {
        c.fillStyle = 'rgba(255,255,255,.34)';
        for (let k = 0; k < n; k++) {
          const g = a + ((b - a) * k) / n;
          const h = a + ((b - a) * (k + 1)) / n;
          c.beginPath();
          c.moveTo(...punto(g, 0.96));
          c.lineTo(...punto(h, 0.96));
          c.lineTo(...punto(g, 0.6));
          c.closePath();
          c.fill();
        }
      }
      c.restore();
    });
  };
}
