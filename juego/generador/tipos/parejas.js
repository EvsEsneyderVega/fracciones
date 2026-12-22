/* Inventa un ejercicio de "parejas". Siempre tiene solución. */
{
  const { generador } = JUEGO;

  generador.tipos.parejas = function (nivel, conf) {
    const figuras = [];
    const claves = new Set();
    const cuantas = nivel > 1 ? 4 : 3;
    while (figuras.length < cuantas) {
      const f = generador.figuraAzar(nivel, { partes: [2, ...conf.partes, 6] });
      const k = f.pintadas.length + '/' + f.partes;
      if (!claves.has(k)) {
        claves.add(k);
        figuras.push(f);
      }
    }
    return { figuras, pregunta: 'Une cada figura con su fracción.' };
  };
}
