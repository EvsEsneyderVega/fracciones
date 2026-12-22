/* Cambia los colores por los de una isla. usarColores(null) vuelve a los originales. */
{
  const originales = { ...JUEGO.color };

  JUEGO.usarColores = (propios) => Object.assign(JUEGO.color, originales, propios);
}
