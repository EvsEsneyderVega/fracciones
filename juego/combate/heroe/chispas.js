/* Cuántos disparos seguidos puede hacer el héroe. */
{
  const { combate } = JUEGO;

  combate.maxChispas = () => 4 + (JUEGO.partida.chispas || 0); // disparos disponibles
}
