/* ¿Tiene el héroe este objeto? */
{
  const { inventario } = JUEGO;

  inventario.tiene = (id, n = 1) => (JUEGO.partida.inventario[id] || 0) >= n;
}
