/* ¿Se puede caminar por aquí? */
{
  const { exploracion, mundo } = JUEGO;

  exploracion.esSolido = (px, py) =>
    mundo.solido[Math.floor(py / exploracion.TAM)]?.[Math.floor(px / exploracion.TAM)] ?? true;
  exploracion.libre = (x, y) =>
    !exploracion.esSolido(x - 8, y - 9) &&
    !exploracion.esSolido(x + 8, y - 9) &&
    !exploracion.esSolido(x - 8, y) &&
    !exploracion.esSolido(x + 8, y);
}
