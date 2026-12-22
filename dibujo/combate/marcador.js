/* Lo que se ve arriba durante el combate: corazones, chispas y vida del enemigo. */
{
  const { combate, dibujo, pelea } = JUEGO;

  const pintar = dibujo.combate;
  const CENTRO = 311; // centro de la barra de vida

  function titulo(c) {
    const { nombre, vida } = pelea.ficha;
    const ronda = vida.length > 1 ? `: ronda ${pelea.ronda + 1} de ${vida.length}` : '';
    dibujo.texto(c, nombre + ronda, CENTRO, 12, { tam: 11.5 });
  }

  function vidaDelEnemigo(c) {
    if (pelea.ficha.vidaComo) pintar.figuraVida(c, CENTRO, 46);
    else pintar.barraVida(c, CENTRO);
    // En táctil el valor de cada rayo ya lo dicen los botones
    if (pelea.partes !== 4 && !JUEGO.entrada.tactil) pintar.valorRayos(c);
    if (pelea.operacion) pintar.operacion(c, pelea.operacion);
  }

  pintar.marcador = function (c) {
    c.save();
    dibujo.corazones(c, 22, 22, JUEGO.partida);
    pintar.chispas(c);
    if (JUEGO.vertical) c.translate(JUEGO.ANCHO / 2 - 322, 66); // la barra va debajo de los corazones
    titulo(c);
    if (combate.hayQueComparar()) pintar.pregunta(c, CENTRO);
    else vidaDelEnemigo(c);
    c.restore();
  };
}
