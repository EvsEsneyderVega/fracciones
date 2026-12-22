/* Avisa, corre hasta la pared y descansa. */
{
  const { combate, pelea } = JUEGO;

  combate.conductas.embiste = function (dt) {
    const { enemigo } = pelea;
    enemigo.fase = enemigo.fase || 'camina';
    enemigo.espera -= dt;
    if (enemigo.fase === 'camina') {
      enemigo.vx = Math.sign(pelea.heroe.x - enemigo.x) * 45 * pelea.ficha.velocidad;
      if (enemigo.espera <= 0) {
        enemigo.fase = 'avisa';
        enemigo.espera = 0.7;
      }
    } else if (enemigo.fase === 'avisa') {
      enemigo.vx = 0;
      enemigo.tiembla = true;
      if (enemigo.espera <= 0) {
        enemigo.fase = 'corre';
        enemigo.espera = 1.5;
        enemigo.tiembla = false;
        enemigo.vx = Math.sign(pelea.heroe.x - enemigo.x || 1) * 280 * pelea.ficha.velocidad;
      }
    } else if (enemigo.fase === 'corre') {
      if (enemigo.x < 34 || enemigo.x > 606 || enemigo.espera <= 0) {
        enemigo.fase = 'descansa';
        enemigo.espera = 1.3;
        enemigo.vx = 0;
      }
    } else if (enemigo.espera <= 0) {
      enemigo.fase = 'camina';
      enemigo.espera = 1.2;
    }
  };
}
