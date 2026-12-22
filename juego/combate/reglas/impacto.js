/* Un rayo llegó al enemigo: se aplica la regla y se mira si terminó la ronda. */
{
  const { combate, pelea } = JUEGO;

  function terminarRonda() {
    const { enemigo, ficha } = pelea;
    const quedanRondas = pelea.ronda < ficha.vida.length - 1;
    combate.explotar(enemigo.x, enemigo.y - 30, ficha.color, 26);
    pelea.ataques = [];
    pelea.sacudida = 0.25;
    if (quedanRondas) {
      pelea.estado = 'cambio';
      pelea.reloj = 1.6;
      enemigo.vx = 0;
      enemigo.tiembla = false;
    } else {
      pelea.estado = 'victoria';
      pelea.reloj = 1.7;
      pelea.rayos = [];
      JUEGO.audio.sonar('premio');
    }
  }

  combate.impacto = function (rayo) {
    if (combate.rebotaEnEscudo(rayo)) return;
    if (combate.hayQueComparar()) combate.responder(rayo);
    else combate.restar(rayo);
    if (pelea.enemigo.vida === 0) terminarRonda();
  };
}
