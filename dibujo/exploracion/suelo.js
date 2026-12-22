/* Pinta las casillas de terreno que se ven. */
{
  const { dibujo, exploracion, mundo } = JUEGO;

  const { TAM } = exploracion;
  const letraEn = (x, y) => mundo.suelo[y]?.[x] || '~'; // más allá del mapa hay mar
  const PISO_DEBAJO = { C: 'p', R: 'p', P: ',' }; // columnas, rocas y palmeras se dibujan encima

  function casilla(c, t, x, y) {
    const letra = letraEn(x, y);
    const px = x * TAM;
    const py = y * TAM;
    if (letra === '#') {
      const conFrente = mundo.suelo[y + 1] && mundo.suelo[y + 1][x] !== '#';
      dibujo.muro(c, px, py, x, y, conFrente);
      return;
    }
    dibujo.terreno(c, PISO_DEBAJO[letra] || letra, {
      x: px,
      y: py,
      col: x,
      fil: y,
      t,
      juntoAlAgua: (a, b) => '~B'.includes(letraEn(x + a, y + b)),
      juntoAlPasto: (a, b) => '.fuTH'.includes(letraEn(x + a, y + b)),
    });
    if (letra === 'B') dibujo.puente(c, px, py, !JUEGO.hecho('puente'));
  }

  dibujo.exploracion.suelo = function (c, t) {
    const x0 = Math.floor(mundo.camara.x / TAM);
    const y0 = Math.floor(mundo.camara.y / TAM);
    for (let y = y0; y <= y0 + Math.ceil(JUEGO.ALTO / TAM); y++)
      for (let x = x0; x <= x0 + Math.ceil(JUEGO.ANCHO / TAM); x++) casilla(c, t, x, y);
  };
}
