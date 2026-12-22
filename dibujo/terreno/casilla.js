/* Una casilla de terreno de 32 x 32. Cada letra del mapa tiene su función en dibujo.terrenos.
   casilla: { x, y, col, fil, t, r, juntoAlAgua, juntoAlPasto }
     r(n)              número al azar que siempre es el mismo para esa casilla
     juntoAlAgua(a, b) ¿la casilla vecina es de agua?  (-1, 0) es la de la izquierda */
{
  const { dibujo } = JUEGO;

  dibujo.LADO = 32.5; // un poco más de 32, para que no se vean rayas entre casillas

  dibujo.terreno = function (c, letra, casilla) {
    const { col, fil } = casilla;
    const r = (n) => dibujo.azar(col, fil, n);
    (dibujo.terrenos[letra] || dibujo.terrenos['.'])(c, { ...casilla, r });
  };
}
