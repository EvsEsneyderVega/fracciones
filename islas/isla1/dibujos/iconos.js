/* Íconos de la mochila: SVG de 48 x 48. col es el color del objeto. */
{
  const { iconos } = JUEGO.dibujo;

  iconos.martillo = (col) => `
    <path d="m22 22 5-4 15 20-5 5z" fill="#b9773f"/>
    <path d="M6 17 21 4l13 13-15 13z" fill="${col}"/>`;
}
