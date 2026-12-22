/* Vuela, cae en picada y descansa en el suelo. */
{
  const { combate, limitar, pelea } = JUEGO;

  combate.conductas.vuela = function (dt) {
    const { enemigo, ficha } = pelea;
    enemigo.vuela = true;
    enemigo.fase = enemigo.fase || 'flota';
    enemigo.espera -= dt;
    if (enemigo.fase === 'flota') {
      enemigo.vx += Math.sign(pelea.heroe.x - enemigo.x) * 90 * dt * ficha.velocidad;
      enemigo.vx = limitar(enemigo.vx, -70, 70);
      enemigo.y += (combate.SUELO - 105 + Math.sin(JUEGO.tiempo * 3) * 10 - enemigo.y) * dt * 3;
      if (enemigo.espera <= 0) {
        enemigo.fase = 'pica';
        enemigo.espera = 1.1 / ficha.velocidad;
        enemigo.dura = enemigo.espera;
        enemigo.desde = enemigo.y;
        // Cae cerca del héroe, pero nunca encima de quien está arrinconado contra la pared
        enemigo.vx = limitar(
          (limitar(pelea.heroe.x, 62, 578) - enemigo.x) / enemigo.dura,
          -260,
          260,
        );
      }
    } else if (enemigo.fase === 'pica') {
      const k = 1 - enemigo.espera / enemigo.dura;
      enemigo.y =
        enemigo.desde +
        Math.sin((limitar(k, 0, 1) * Math.PI) / 2) * (combate.SUELO - 2 - enemigo.desde);
      if (enemigo.espera <= 0) {
        enemigo.fase = 'cansado';
        enemigo.espera = 1.5;
        enemigo.vx = 0;
      } // se cansa en el suelo: es el momento de dispararle
    } else if (enemigo.espera <= 0) {
      enemigo.fase = 'flota';
      enemigo.espera = 1.5 / ficha.velocidad;
      enemigo.despega = 0.7;
      enemigo.vx = (enemigo.x < 320 ? 1 : -1) * 70;
    }
  };
}
