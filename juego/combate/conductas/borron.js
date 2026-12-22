/* Jefe de la isla 2: salta sobre el héroe o hace llover tinta. */
{
  const { combate, limitar, pelea } = JUEGO;

  /* Jefe de la isla 2: salta sobre el héroe o hace llover tinta */
  combate.conductas.borron = function (dt) {
    const { heroe, enemigo } = pelea;
    enemigo.fase = enemigo.fase || 'camina';
    enemigo.espera -= dt;
    const v = pelea.ficha.velocidad;
    if (enemigo.fase === 'camina') {
      enemigo.vx = Math.sign(heroe.x - enemigo.x) * 45 * v;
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
          enemigo.vy = -560;
          enemigo.vx = limitar((heroe.x - enemigo.x) / 1.02, -300, 300);
          enemigo.enSuelo = false;
          enemigo.fase = 'cae';
        } else {
          const n = 3 + Math.min(1, pelea.ronda >> 1);
          const base = combate.entre(0, 60);
          for (let i = 0; i < n; i++)
            pelea.ataques.push({
              tipo: 'lluvia',
              x: limitar(i === 0 ? heroe.x : base + 60 + ((i - 0.5) * 560) / n, 30, 610),
              y: combate.SUELO - 250,
              vx: 0,
              vy: 0,
              r: 10,
              peso: 620,
              falta: 0.7 + i * 0.28,
            });
          enemigo.fase = 'camina';
          enemigo.espera = 2.3 / v;
        }
      }
    } else if (enemigo.fase === 'cae') {
      if (enemigo.enSuelo) {
        enemigo.vx = 0;
        pelea.sacudida = 0.3;
        JUEGO.audio.sonar('golpe');
        for (const s of [-1, 1])
          pelea.ataques.push({
            tipo: 'onda',
            x: enemigo.x + s * 45,
            y: combate.SUELO,
            vx: s * 150 * v,
            r: 10,
          });
        enemigo.fase = 'descansa';
        enemigo.espera = 1.7;
      }
    } else if (enemigo.espera <= 0) {
      enemigo.fase = 'camina';
      enemigo.espera = 1.2 / v;
    }
  };
}
