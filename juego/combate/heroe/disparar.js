/* El héroe lanza un rayo. */
{
  const { combate, pelea } = JUEGO;

  combate.disparar = function (boton) {
    const { heroe } = pelea;
    const id = Object.keys(JUEGO.partida.inventario).find(
      (k) => JUEGO.partida.inventario[k] > 0 && JUEGO.datos.objetos[k]?.boton === boton,
    );
    if (!id || heroe.espera > 0) return; // sin ese rayo, o muy seguido
    if (heroe.chispas < 1) {
      heroe.sinChispas = 0.4;
      return;
    }
    const o = JUEGO.datos.objetos[id];
    heroe.chispas--;
    heroe.espera = combate.ESPERA;
    heroe.dispara = 0.16;
    pelea.rayos.push({
      x: heroe.x + heroe.mira * 18,
      y: heroe.y - 23,
      vx: heroe.mira * 430,
      boton,
      par: pelea.enemigo.par,
      col: o.color,
      r: boton === 2 ? 9 : 6,
    });
    JUEGO.audio.sonar('disparo' + boton);
  };
}
