/* Cuántas partes tiene pintadas una figura. */
{
  const { retos } = JUEGO;

  retos.cuantasPintadas = (f) => (Array.isArray(f.pintadas) ? f.pintadas.length : f.pintadas);
}
