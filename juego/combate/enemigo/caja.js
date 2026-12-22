/* Tamaño del cuerpo del enemigo: [ancho, alto]. Cada dibujo dice el suyo en combate.CAJAS */
{
  const { combate, pelea } = JUEGO;

  combate.cajaEnemigo = () =>
    combate.CAJAS[pelea.ficha.dibujo].map((v) => v * 1.2 * pelea.ficha.tamano);
}
