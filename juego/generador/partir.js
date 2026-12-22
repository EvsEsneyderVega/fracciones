/* Parte un número en sumandos. */
{
  const { azar, generador } = JUEGO;

  /* Parte un número en k sumandos de al menos 1: partir(5, 2) -> [2, 3] */
  generador.partir = function (n, k) {
    const cortes = azar
      .revolver(Array.from({ length: n - 1 }, (_, i) => i + 1))
      .slice(0, k - 1)
      .sort((a, b) => a - b);
    return [...cortes, n].map((c, i) => c - (cortes[i - 1] || 0));
  };
}
