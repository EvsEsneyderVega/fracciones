/* Jefe de la isla 4: golpea el piso, lanza pesas o cruza la arena. */
{
  const { combate, limitar, pelea } = JUEGO;

  /* Jefe de la isla 4: golpea el piso con sus platos, lanza pesas o cruza la arena */
  combate.conductas.balanza = function (dt) {
    const { heroe, enemigo } = pelea;
    enemigo.fase = enemigo.fase || 'camina';
    enemigo.espera -= dt;
    const v = pelea.ficha.velocidad;
    if (enemigo.fase === 'camina') {
      enemigo.vx = Math.sign(heroe.x - enemigo.x) * 34 * v;
      if (enemigo.espera <= 0) {
        enemigo.fase = 'avisa';
        enemigo.espera = 0.7;
        enemigo.turno = (enemigo.turno || 0) + 1;
      }
    } else if (enemigo.fase === 'avisa') {
      enemigo.vx = 0;
      enemigo.tiembla = true;
      if (enemigo.espera <= 0) {
        enemigo.tiembla = false;
        const q = enemigo.turno % 3;
        if (q === 1) {
          pelea.sacudida = 0.3;
          JUEGO.audio.sonar('golpe');
          for (const s of [-1, 1])
            pelea.ataques.push({
              tipo: 'onda',
              x: enemigo.x + s * 44,
              y: combate.SUELO,
              vx: s * 165 * v,
              r: 10,
            });
          enemigo.fase = 'descansa';
          enemigo.espera = 1.6;
        } else if (q === 2) {
          for (const k of [1, 0.6, 0.25])
            pelea.ataques.push({
              tipo: 'piedra',
              x: enemigo.x,
              y: enemigo.y - 100,
              vx: limitar((heroe.x - enemigo.x) * k, -300, 300),
              vy: -200 - (1 - k) * 160,
              r: 11,
            });
          enemigo.fase = 'camina';
          enemigo.espera = 2.4 / v;
        } else {
          enemigo.fase = 'corre';
          enemigo.espera = 1.7;
          enemigo.vx = Math.sign(heroe.x - enemigo.x || 1) * 230 * v;
        }
      }
    } else if (enemigo.fase === 'corre') {
      if (enemigo.x < 60 || enemigo.x > 580 || enemigo.espera <= 0) {
        enemigo.vx = 0;
        enemigo.fase = 'descansa';
        enemigo.espera = 1.9;
      }
    } else if (enemigo.espera <= 0) {
      enemigo.fase = 'camina';
      enemigo.espera = 1.6 / v;
    }
  };
}
