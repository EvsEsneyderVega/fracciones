/* Inventa un ejercicio de "armar". Siempre tiene solución. */
{
  const { azar, generador } = JUEGO;

  generador.tipos.armar = function (nivel, conf) {
    const d = azar.uno(conf.partes);
    const meta = azar.entero(Math.max(2, d - 3), d);
    const buenas = generador.partir(meta, Math.min(meta, nivel > 1 ? 3 : 2));
    const extra = Array.from({ length: 2 }, () => azar.entero(1, Math.max(1, meta - 1)));
    return {
      objetivo: `${meta}/${d}`,
      piezas: azar.revolver([...buenas, ...extra]).map((n) => `${n}/${d}`),
      pregunta: `Junta piezas hasta llegar a {${meta}/${d}}.`,
    };
  };
}
