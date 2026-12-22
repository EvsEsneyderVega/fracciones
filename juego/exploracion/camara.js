/* La cámara sigue al héroe con suavidad. */
{
  const { exploracion, limitar, mundo } = JUEGO;

  const { TAM } = exploracion;

  exploracion.moverCamara = function () {
    const { ANCHO: W, ALTO: H, vertical } = JUEGO;
    const { heroe, camara } = mundo;

    // Con controles táctiles se pasa un poco del borde, para que los botones no tapen al héroe
    const { tactil } = JUEGO.entrada;
    const ladoX = tactil && !vertical ? 130 : 0;
    const abajo = vertical ? H * 0.32 : tactil ? 60 : 0;

    const x = limitar(heroe.x - W / 2, -ladoX, mundo.ancho * TAM - W + ladoX);
    const y = limitar(heroe.y - H * (vertical ? 0.45 : 0.5), 0, mundo.alto * TAM - H + abajo);
    mundo.camara = camara
      ? { x: camara.x + (x - camara.x) * 0.14, y: camara.y + (y - camara.y) * 0.14 }
      : { x, y };
  };
}
