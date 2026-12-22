/* Inventa un ejercicio de "recta". Siempre tiene solución. */
{
  const { azar, generador } = JUEGO;

  generador.tipos.recta = function (nivel, conf) {
    const d = azar.uno(conf.partes);
    const cuantas = nivel > 2 ? 3 : 2;
    return {
      partes: d,
      fracciones: azar
        .revolver(Array.from({ length: d }, (_, i) => i + 1))
        .slice(0, cuantas)
        .map((k) => `${k}/${d}`),
      pregunta: 'Ubica cada fracción en la recta.',
    };
  };
}
