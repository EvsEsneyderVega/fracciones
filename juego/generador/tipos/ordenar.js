/* Inventa un ejercicio de "ordenar". Siempre tiene solución. */
{
  const { azar, generador } = JUEGO;

  generador.tipos.ordenar = function (nivel, conf) {
    const cuantas = nivel > 2 ? 4 : 3;
    const abajo = nivel === 1 || (nivel > 2 && Math.random() < 0.5);
    const d = azar.uno(conf.partes.filter((x) => x >= cuantas));
    const n = azar.entero(1, 3);
    const fracciones = abajo
      ? azar
          .revolver(Array.from({ length: d }, (_, i) => i + 1))
          .slice(0, cuantas)
          .map((k) => `${k}/${d}`)
      : azar
          .revolver([2, 3, 4, 5, 6, 8, 9, 10].filter((k) => k > n))
          .slice(0, cuantas)
          .map((k) => `${n}/${k}`);
    return { fracciones, figuras: nivel < 3, pregunta: 'Ordena de menor a mayor.' };
  };
}
