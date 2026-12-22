/* El héroe se mueve, salta y recupera chispas. */
{
  const { combate, entrada, pelea } = JUEGO;

  combate.controlarHeroe = function (dt) {
    const { heroe } = pelea;
    if (heroe.empuje <= 0) {
      heroe.vx = (entrada.pulsada('der') - entrada.pulsada('izq')) * combate.CORRER;
      if (heroe.vx) heroe.mira = Math.sign(heroe.vx);
    }
    heroe.andar = heroe.vx && heroe.enSuelo ? heroe.andar + dt : 0;
    if (entrada.tocada('saltar') && heroe.enSuelo) {
      heroe.vy = -combate.SALTO;
      heroe.enSuelo = false;
      JUEGO.audio.sonar('salto');
    }
    combate.moverCuerpo(heroe, dt, entrada.pulsada('abajo'));
    if (heroe.chispas < combate.maxChispas() && (heroe.recarga += dt) >= combate.RECARGA) {
      heroe.recarga = 0;
      heroe.chispas++;
    }
  };

  combate.atenderDisparos = function () {
    if (entrada.tocada('ataque1')) combate.disparar(1);
    else if (entrada.tocada('ataque2')) combate.disparar(2);
  };
}
