/* Inventa un ejercicio de "vaso". Siempre tiene solución. */
{
  const { azar, generador } = JUEGO;

  generador.tipos.vaso = function (nivel, conf) {
    let d, a, b, usos, suma;
    do {
      d = azar.uno(conf.partes);
      a = azar.entero(1, 2);
      b = azar.entero(a + 1, a + 2);
      usos = azar.entero(2, nivel + 1);
      suma = Array.from({ length: usos }, () => azar.uno([a, b])).reduce((x, y) => x + y, 0);
    } while (suma > d || b >= d);
    const exacto = nivel > 1;
    return {
      inicio: `${d - suma}/${d}`,
      jarras: [`${a}/${d}`, `${b}/${d}`],
      usos: exacto ? usos : undefined,
      pregunta: exacto
        ? `Llena el vaso hasta 1 con exactamente ${usos} jarras.`
        : 'Llena el vaso justo hasta 1.',
    };
  };
}
