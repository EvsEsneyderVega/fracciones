/* Íconos de la mochila: SVG de 48 x 48. col es el color del objeto. */
{
  const { iconos } = JUEGO.dibujo;

  iconos.rayo = (col) => `
    <path d="M27 4 10 27h11l-4 17 20-26H25z" fill="${col}"/>`;
}
