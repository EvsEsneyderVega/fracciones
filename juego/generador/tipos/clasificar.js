/* Inventa un ejercicio de "clasificar". Siempre tiene solución. */
{
  const { azar, generador } = JUEGO;

  generador.tipos.clasificar = function (nivel, conf) {
    const total = nivel + 3;
    const enteras = azar.entero(2, total - 2);
    const ds = azar.revolver([2, 3, 4, 5, 6, 7, 8, 9, 10].slice(0, 4 + nivel * 2));
    const tarjetas = ds.slice(0, enteras).map((d) => `${d}/${d}`);
    const usadas = new Set(tarjetas);
    while (tarjetas.length < total) {
      const d = azar.uno(ds);
      const n = nivel > 1 && d > 2 ? azar.entero(d - 2, d - 1) : azar.entero(1, d - 1);
      const f = `${n}/${d}`;
      if (!usadas.has(f)) {
        usadas.add(f);
        tarjetas.push(f);
      }
    }
    return {
      tarjetas: azar.revolver(tarjetas),
      pregunta: '¿Cuáles son 1 entero y cuáles no llegan?',
    };
  };
}
