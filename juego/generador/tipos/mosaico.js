/* Inventa un ejercicio de "mosaico". Siempre tiene solución. */
{
  const { azar, generador } = JUEGO;

  generador.tipos.mosaico = function (nivel, conf) {
    const [W, H, k] = azar.uno(conf.tablas);
    const dueno = Array(W * H).fill(-1);
    const vecinas = (i) =>
      [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]
        .map(([a, b]) => [(i % W) + a, ((i / W) | 0) + b])
        .filter(([x, y]) => x >= 0 && x < W && y >= 0 && y < H)
        .map(([x, y]) => y * W + x);
    azar
      .revolver(dueno.map((_, i) => i))
      .slice(0, k)
      .forEach((i, n) => {
        dueno[i] = n;
      });
    while (dueno.includes(-1)) {
      const i = azar.uno(
        dueno.flatMap((v, j) => (v < 0 && vecinas(j).some((q) => dueno[q] >= 0) ? [j] : [])),
      );
      dueno[i] = dueno[azar.uno(vecinas(i).filter((q) => dueno[q] >= 0))];
    }
    const piezas = Array.from({ length: k }, (_, n) => {
      const c = dueno.flatMap((v, i) => (v === n ? [[i % W, (i / W) | 0]] : []));
      const x0 = Math.min(...c.map((p) => p[0]));
      const y0 = Math.min(...c.map((p) => p[1]));
      const x1 = Math.max(...c.map((p) => p[0]));
      const y1 = Math.max(...c.map((p) => p[1]));
      return Array.from({ length: y1 - y0 + 1 }, (_, y) =>
        Array.from({ length: x1 - x0 + 1 }, (_, x) =>
          c.some((p) => p[0] === x + x0 && p[1] === y + y0) ? 'X' : '.',
        ).join(''),
      );
    });
    return {
      ancho: W,
      alto: H,
      piezas: azar.revolver(piezas),
      pregunta: 'Encaja las piezas hasta llenar la tabla.',
    };
  };
}
