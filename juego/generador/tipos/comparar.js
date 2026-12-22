/* Inventa un ejercicio de "comparar". Siempre tiene solución. */
{
  const { azar, generador } = JUEGO;

  generador.tipos.comparar = function (nivel, conf) {
    if (nivel > 1 && Math.random() < 0.12) {
      const [d, k] = azar.revolver([2, 3, 4, 5, 6, 8]);
      return { a: `${d}/${d}`, b: `${k}/${k}`, pregunta: '¿Cuál pesa más? Elige el signo.' };
    }
    const [a, b] = generador.parDistinto(nivel === 1 ? 'abajo' : nivel === 2 ? 'arriba' : 'mixto');
    return { a, b, figuras: nivel < 3, pregunta: '¿Cuál pesa más? Elige el signo.' };
  };
}
