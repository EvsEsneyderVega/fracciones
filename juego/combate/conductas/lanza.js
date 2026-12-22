/* Guarda distancia, lanza dos bolas y descansa. */
{
  const { combate, limitar, pelea } = JUEGO;

  /* Muñecos: guardan distancia, lanzan dos bolas y descansan */
  combate.conductas.lanza = function (dt) {
    const { enemigo } = pelea;
    enemigo.fase = enemigo.fase || 'camina';
    enemigo.espera -= dt;
    const v = pelea.ficha.velocidad;
    const d = pelea.heroe.x - enemigo.x;
    if (enemigo.fase === 'camina') {
      enemigo.vx =
        Math.abs(d) < 170 && enemigo.x > 50 && enemigo.x < 590
          ? -Math.sign(d) * 85 * v
          : Math.sign(d) * 40 * v;
      if (enemigo.espera <= 0) {
        enemigo.fase = 'avisa';
        enemigo.espera = 0.55;
      }
    } else if (enemigo.fase === 'avisa') {
      enemigo.vx = 0;
      enemigo.tiembla = true;
      if (enemigo.espera <= 0) {
        enemigo.tiembla = false;
        for (const k of [1, 0.55])
          pelea.ataques.push({
            tipo: 'bola',
            x: enemigo.x,
            y: enemigo.y - 48 * pelea.ficha.tamano,
            vx: limitar(d * k, -330, 330),
            vy: k === 1 ? -250 : -330,
            r: 10,
            peso: 620,
          });
        enemigo.fase = 'descansa';
        enemigo.espera = 1.5;
      }
    } else if (enemigo.espera <= 0) {
      enemigo.fase = 'camina';
      enemigo.espera = 1.5 / v;
    }
  };
}
