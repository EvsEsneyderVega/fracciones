/* Inventa un ejercicio de "lunas". Siempre tiene solución. */
{
  const { azar, generador } = JUEGO;

  generador.tipos.lunas = function (nivel, conf) {
    const lunas = new Map();
    const ds = [2, ...conf.partes, 6]; // cada luna con un valor distinto
    while (lunas.size < (nivel > 1 ? 4 : 3)) {
      const d = azar.uno(ds);
      const n = azar.entero(1, d - 1);
      if (!lunas.has((n / d).toFixed(4))) lunas.set((n / d).toFixed(4), `${n}/${d}`);
    }
    return {
      lunas: [...lunas.values()],
      pregunta: 'Une cada luna con el pedazo que le falta para ser 1.',
    };
  };
}
