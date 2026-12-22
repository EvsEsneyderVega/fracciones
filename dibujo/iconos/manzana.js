/* Íconos de la mochila: SVG de 48 x 48. col es el color del objeto. */
{
  const { iconos } = JUEGO.dibujo;

  iconos.manzana = (col) => `
    <path d="M27 12C12 5 6 16 8 28c2 10 10 17 19 14z" fill="${col}"/>
    <path d="M27 17c-5 2-6 17 0 20z" fill="#fff4d9"/>
    <path d="M26 11c0-4 2-6 5-8" fill="none"/>`;
}
