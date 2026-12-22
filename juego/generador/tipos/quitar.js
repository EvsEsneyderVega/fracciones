/* Inventa un ejercicio de "quitar". Siempre tiene solución. */
{
  const { azar, generador } = JUEGO;

  generador.tipos.quitar = function (nivel, conf) {
    const d = azar.uno(conf.partes);
    const inicio = azar.entero(Math.max(3, d - 2), d);
    const piezas = generador.partir(inicio, Math.min(inicio, nivel > 1 ? 4 : 3));
    const quita = piezas.slice(0, azar.entero(1, piezas.length - 1)).reduce((a, b) => a + b, 0);
    return {
      piezas: azar.revolver(piezas).map((n) => `${n}/${d}`),
      dejar: `${inicio - quita}/${d}`,
      pregunta: `Tienes {${inicio}/${d}}. Quita piezas hasta que queden {${inicio - quita}/${d}}.`,
    };
  };
}
