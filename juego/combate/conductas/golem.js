/* Jefe de la isla 1: pisa fuerte o lanza piedras. */
{
  const { combate, limitar, pelea } = JUEGO;

  combate.conductas.golem = function (dt) {
    const { enemigo } = pelea;
    enemigo.fase = enemigo.fase || 'camina';
    enemigo.espera -= dt;
    const v = pelea.ficha.velocidad;
    if (enemigo.fase === 'camina') {
      enemigo.vx = Math.sign(pelea.heroe.x - enemigo.x) * 38 * v;
      if (enemigo.espera <= 0) {
        enemigo.fase = 'avisa';
        enemigo.espera = 0.6;
        enemigo.turno = (enemigo.turno || 0) + 1;
      }
    } else if (enemigo.fase === 'avisa') {
      enemigo.vx = 0;
      enemigo.tiembla = true;
      if (enemigo.espera <= 0) {
        enemigo.tiembla = false;
        if (enemigo.turno % 2) {
          enemigo.vy = -300;
          enemigo.enSuelo = false;
          enemigo.pisa = true;
          enemigo.fase = 'cae';
          enemigo.espera = 3;
        } else {
          const d = pelea.heroe.x - enemigo.x;
          pelea.ataques.push({
            tipo: 'piedra',
            x: enemigo.x,
            y: enemigo.y - 95,
            vx: limitar(d * 0.95, -300, 300),
            vy: -230,
            r: 11,
          });
          if (pelea.ronda)
            pelea.ataques.push({
              tipo: 'piedra',
              x: enemigo.x,
              y: enemigo.y - 95,
              vx: limitar(d * 0.5, -200, 200),
              vy: -320,
              r: 11,
            });
          enemigo.fase = 'camina';
          enemigo.espera = 1.15 / v;
        }
      }
    } else if (enemigo.enSuelo) {
      if (enemigo.pisa) {
        enemigo.pisa = false;
        pelea.sacudida = 0.3;
        JUEGO.audio.sonar('golpe');
        for (const s of [-1, 1])
          pelea.ataques.push({
            tipo: 'onda',
            x: enemigo.x + s * 30,
            y: combate.SUELO,
            vx: s * 175 * v,
            r: 10,
          });
      }
      enemigo.fase = 'camina';
      enemigo.espera = 1.2 / v;
    }
  };
}
