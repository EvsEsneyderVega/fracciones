/* Íconos de la mochila: SVG de 48 x 48. col es el color del objeto. */
{
  const { iconos } = JUEGO.dibujo;

  iconos.botas = (col) => `
    <path d="M12 6h14v20l12 5c4 2 4 9 0 9H12z" fill="${col}"/>
    <path d="M12 40h28M12 13h14" fill="none"/>`;

  iconos.pesa = (col) => `
    <circle cx="24" cy="11" r="5" fill="none"/>
    <path d="M14 17h20l6 25H8z" fill="${col}"/>`;
}
