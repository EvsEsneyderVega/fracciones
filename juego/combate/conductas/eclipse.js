/* Jefe de la isla 3: lanza lunas que van y vuelven, y cae sobre el héroe. */
{
  const { combate, limitar, pelea } = JUEGO;

  /* Jefe de la isla 3: lanza lunas que van y vuelven, y luego cae sobre el héroe */
  combate.conductas.eclipse = function (dt) {
    const { heroe, enemigo } = pelea;
    enemigo.vuela = true;
    enemigo.fase = enemigo.fase || 'flota';
    enemigo.espera -= dt;
    const v = pelea.ficha.velocidad;
    if (enemigo.fase === 'flota') {
      enemigo.vx = limitar(
        enemigo.vx + Math.sign((heroe.x < 320 ? 470 : 170) - enemigo.x) * 160 * dt,
        -90,
        90,
      );
      enemigo.y += (combate.SUELO - 52 + Math.sin(JUEGO.tiempo * 2.4) * 10 - enemigo.y) * dt * 3;
      if (enemigo.espera <= 0) {
        enemigo.turno = (enemigo.turno || 0) + 1;
        enemigo.vx = 0;
        enemigo.fase = 'avisa';
        enemigo.espera = 0.6;
      }
    } else if (enemigo.fase === 'avisa') {
      enemigo.tiembla = true;
      enemigo.vx = 0;
      if (enemigo.espera <= 0) {
        enemigo.tiembla = false;
        if (enemigo.turno % 2) {
          const s = Math.sign(heroe.x - enemigo.x) || 1;
          for (let i = 0; i < (pelea.ronda > 1 ? 2 : 1); i++)
            pelea.ataques.push({
              tipo: 'luna',
              x: enemigo.x,
              y: combate.SUELO - 20 - i * 58,
              vx: s * 330,
              frena: -s * 250 * v,
              vy: 0,
              r: 12,
              peso: 0,
            });
          enemigo.fase = 'flota';
          enemigo.espera = 2.5 / v;
        } else {
          enemigo.fase = 'pica';
          enemigo.espera = enemigo.dura = 1 / v;
          enemigo.desde = enemigo.y;
          enemigo.vx = limitar((limitar(heroe.x, 70, 570) - enemigo.x) / enemigo.dura, -300, 300);
        }
      }
    } else if (enemigo.fase === 'pica') {
      const k = 1 - enemigo.espera / enemigo.dura;
      enemigo.y =
        enemigo.desde +
        Math.sin((limitar(k, 0, 1) * Math.PI) / 2) * (combate.SUELO - 2 - enemigo.desde);
      if (enemigo.espera <= 0) {
        pelea.sacudida = 0.25;
        JUEGO.audio.sonar('golpe');
        enemigo.fase = 'cansado';
        enemigo.espera = 2.2;
        enemigo.vx = 0;
      }
    } else if (enemigo.espera <= 0) {
      enemigo.fase = 'flota';
      enemigo.espera = 1.6 / v;
      enemigo.despega = 0.8;
    }
  };
}
