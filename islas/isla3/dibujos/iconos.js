/* Íconos de la mochila: SVG de 48 x 48. col es el color del objeto. */
{
  const { iconos } = JUEGO.dibujo;

  iconos.cristal = (col) => `
    <path d="M24 4 40 17 24 44 8 17z" fill="${col}"/>
    <path d="M8 17h32M24 4l-7 13 7 27 7-27z" fill="none"/>`;

  iconos.farol = (col) => `
    <path d="M17 12c0-9 14-9 14 0" fill="none"/>
    <path d="M12 12h24v5H12zM12 38h24v5H12z" fill="#75698c"/>
    <path d="M15 17h18v21H15z" fill="#fff4d9"/>
    <path d="M24 21c5 6 5 13 0 13s-5-7 0-13z" fill="${col}"/>`;
}
