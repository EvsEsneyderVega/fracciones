/* Se desvanece y aparece en otro lugar. Solo se le puede dar cuando se ve. */
{
  const { combate, pelea } = JUEGO;

  combate.conductas.aparece = function (dt) {
    const { enemigo } = pelea;
    enemigo.vuela = true;
    enemigo.fase = enemigo.fase || 'flota';
    enemigo.espera -= dt;
    enemigo.vx = 0;
    if (enemigo.fase === 'flota') {
      enemigo.y += Math.sin(JUEGO.tiempo * 4) * 10 * dt;
      if (enemigo.espera <= 0) {
        enemigo.fase = 'desvanece';
        enemigo.espera = 0.5;
      }
    } else if (enemigo.fase === 'desvanece') {
      if (enemigo.espera <= 0) {
        const lados = [80, 200, 320, 440, 560].filter((x) => Math.abs(x - pelea.heroe.x) > 130);
        enemigo.x = lados[Math.floor(Math.random() * lados.length)];
        enemigo.y = combate.SUELO - (Math.random() < 0.6 ? 6 : 66);
        enemigo.fase = 'asoma';
        enemigo.espera = 0.6;
        enemigo.tiro = Math.max(0.6, pelea.ficha.dispara * 0.8);
      }
    } else if (enemigo.espera <= 0) {
      enemigo.fase = 'flota';
      enemigo.espera = 2.6 / pelea.ficha.velocidad;
    }
  };
}
