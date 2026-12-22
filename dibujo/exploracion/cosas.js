/* Pinta lo que está sobre el suelo: primero lo de más arriba, para que lo de abajo lo tape. */
{
  const { dibujo, mundo } = JUEGO;

  const { pintores } = dibujo.exploracion;

  function seVe(e) {
    const { x, y } = mundo.camara;
    if (e.tipo === 'R' && JUEGO.hecho('rocas')) return false;
    return e.x > x - 110 && e.x < x + JUEGO.ANCHO + 40 && e.y > y - 20 && e.y < y + JUEGO.ALTO + 70;
  }

  dibujo.exploracion.cosas = function (c, t) {
    const heroe = { tipo: 'heroe', x: mundo.heroe.x, y: mundo.heroe.y };
    const visibles = [...mundo.cosas.filter(seVe), heroe].sort((a, b) => a.y - b.y);
    for (const e of visibles) (pintores[e.tipo] || pintores.otra)(c, e, t);
  };
}
