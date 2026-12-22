/* Azar: un entero, un elemento o una lista revuelta. */
{
  const { azar } = JUEGO;

  azar.entero = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  azar.uno = (l) => l[azar.entero(0, l.length - 1)];
  azar.revolver = (l) =>
    l
      .map((x) => [Math.random(), x])
      .sort((a, b) => a[0] - b[0])
      .map((x) => x[1]);
}
