/* Dos fracciones distintas para comparar. */
{
  const { azar, generador } = JUEGO;

  /* Dos fracciones distintas: con el mismo número de abajo, con el mismo de arriba, o cualquiera de los dos casos */
  generador.parDistinto = function (clase) {
    const modo = clase === 'mixto' ? azar.uno(['abajo', 'arriba']) : clase;
    if (modo === 'abajo') {
      const d = azar.uno([4, 5, 6, 8, 10]);
      const [a, b] = azar.revolver(Array.from({ length: d }, (_, i) => i + 1));
      return [`${a}/${d}`, `${b}/${d}`];
    }
    const n = azar.entero(1, 3);
    const [a, b] = azar.revolver([2, 3, 4, 5, 6, 8, 10].filter((k) => k > n));
    return [`${n}/${a}`, `${n}/${b}`];
  };
}
