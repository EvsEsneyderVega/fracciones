/* Íconos de la mochila: SVG de 48 x 48. col es el color del objeto. */
{
  const { iconos } = JUEGO.dibujo;

  iconos.pincel = (col) => `
    <path d="M22 24 36 6c3-3 8 1 5 5L27 28z" fill="#b9773f"/>
    <path d="M21 23c5 0 9 4 8 9-2 9-13 12-23 10 6-3 3-8 6-14 2-3 5-5 9-5z" fill="${col}"/>`;

  iconos.paleta = (col) => `
    <path d="M24 6C11 6 4 15 5 25c1 11 11 18 20 17 6-1 3-7 6-10 4-3 12 1 12-8C43 13 34 6 24 6z" fill="${col}"/>
    <circle cx="16" cy="17" r="3.5" fill="#ff5d73"/>
    <circle cx="28" cy="14" r="3.5" fill="#4c8ff0"/>
    <circle cx="13" cy="28" r="3.5" fill="#ffc845"/>`;
}
