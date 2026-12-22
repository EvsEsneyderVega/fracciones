/* Regla de comparar: el rayo lleva una de las dos fracciones y hay que acertar la que piden. */
{
  const { combate, frac, pelea } = JUEGO;

  combate.responder = function (rayo) {
    const { enemigo, ficha } = pelea;
    if (rayo.par !== enemigo.par) return; // ese rayo era de la pregunta anterior

    const [x, y] = enemigo.par.map(frac.leer);
    const [mia, otra] = rayo.boton === 1 ? [x, y] : [y, x];
    const esMayor = frac.valor(mia) > frac.valor(otra);
    const bien = esMayor === (ficha.regla[pelea.ronda] === 'mayor');

    enemigo.escudo = Math.max(enemigo.escudo, 0.5);
    enemigo.vida = bien ? enemigo.vida - 1 : Math.min(enemigo.max, enemigo.vida + 1);
    pelea.operacion = { t: 3.2, comparo: { x, y, bien } };
    JUEGO.audio.sonar(bien ? 'golpe' : 'pasarse');
    combate.nuevoPar();
  };
}
