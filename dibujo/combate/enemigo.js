/* El enemigo en combate: tiembla antes de atacar y parpadea cuando recibe un golpe. */
{
  const { combate, dibujo, limitar, pelea } = JUEGO;

  function transparencia({ fase, espera, golpe }, t) {
    if (fase === 'desvanece') return limitar(espera * 2, 0.06, 1);
    if (fase === 'asoma') return limitar(0.6 - espera, 0.06, 0.55);
    return golpe > 0 && Math.sin(t * 60) > 0 ? 0.4 : 1;
  }

  dibujo.combate.enemigo = function (c, t) {
    const { enemigo, ficha, heroe } = pelea;
    const temblor = enemigo.tiembla ? Math.sin(t * 60) * 2.5 : 0;
    dibujo.sombra(c, enemigo.x, combate.SUELO, 20 * ficha.tamano);
    c.globalAlpha = transparencia(enemigo, t);
    dibujo.enemigo(c, enemigo.x + temblor, enemigo.y, ficha, t, {
      mira: Math.sign(heroe.x - enemigo.x) || -1,
      escala: 1.2,
      aplastar: enemigo.enSuelo || enemigo.vuela ? 0 : -0.1,
    });
    c.globalAlpha = 1;
  };
}
