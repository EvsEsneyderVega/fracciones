/* El enemigo sigue su conducta, dispara, se mueve y lastima si toca al héroe. */
{
  const { combate, pelea } = JUEGO;

  combate.actuarEnemigo = function (dt) {
    const { enemigo, ficha } = pelea;
    combate.conductas[ficha.conducta](dt);
    combate.dispararEnemigo(dt);
    combate.moverCuerpo(enemigo, dt);
    if (enemigo.vx) enemigo.mira = Math.sign(enemigo.vx);
  };

  /* El choque perdona un poco: la caja es más pequeña que el dibujo */
  combate.revisarChoque = function ([ancho, alto]) {
    const { enemigo, heroe } = pelea;
    if (combate.inofensivo()) return;
    if (combate.tocan(heroe.x, heroe.y - 22, 9, enemigo, ancho * 0.72, alto * 0.8))
      combate.recibir(enemigo.x);
  };
}
