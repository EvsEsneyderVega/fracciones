/* El héroe recibe un golpe. */
{
  const { combate, pelea } = JUEGO;

  combate.recibir = function (desde) {
    const { heroe } = pelea;
    if (heroe.inmune > 0 || pelea.estado !== 'pelea') return;
    const p = JUEGO.partida;
    p.vida = Math.max(0, p.vida - pelea.ficha.dano);
    heroe.inmune = 1.5;
    heroe.empuje = 0.22;
    heroe.vx = (heroe.x < desde ? -1 : 1) * 190;
    heroe.vy = -190;
    heroe.enSuelo = false;
    pelea.sacudida = 0.2;
    JUEGO.audio.sonar('dolor');
    if (p.vida <= 0) {
      pelea.estado = 'derrota';
      pelea.reloj = 1.3;
    }
  };
}
