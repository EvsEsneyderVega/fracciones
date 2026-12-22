/* Qué hay que hacer con el rival: vaciarlo, llenarlo hasta 1 o comparar. */
{
  const { combate, pelea } = JUEGO;

  // disparos disponibles
  combate.hayQueLlenar = () => pelea.ficha.meta === 'llenar'; // isla 3: se completa hasta 1 en vez de vaciar

  combate.hayQueComparar = () => pelea.ficha.meta === 'comparar'; // isla 4: se dispara la fracción que piden
}
