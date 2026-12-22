/* Desde dónde se mira el combate. */
{
  const { combate, dibujo, limitar, pelea } = JUEGO;

  /* Vertical: se acerca cuando los dos están juntos y se aleja cuando se separan */
  function seguirALosDos(c) {
    const { heroe, enemigo, camara } = pelea;
    const ancho = limitar(Math.abs(heroe.x - enemigo.x) + 125, 360, 640);
    const x = limitar((heroe.x + enemigo.x) / 2, ancho / 2, 640 - ancho / 2);
    const v = camara
      ? { ancho: camara.ancho + (ancho - camara.ancho) * 0.07, x: camara.x + (x - camara.x) * 0.1 }
      : { ancho, x };
    pelea.camara = v;

    const z = JUEGO.ANCHO / v.ancho;
    c.translate(JUEGO.ANCHO / 2, JUEGO.ALTO * 0.64);
    c.scale(z, z);
    c.translate(-limitar(v.x, v.ancho / 2, 640 - v.ancho / 2), -combate.SUELO);
  }

  /* Los golpes fuertes hacen temblar la pantalla, menos a quien pidió menos movimiento en su equipo */
  const menosMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
  function sacudir(c) {
    if (pelea.sacudida <= 0 || menosMovimiento.matches) return;
    c.translate(Math.sin(JUEGO.tiempo * 80) * 4, Math.cos(JUEGO.tiempo * 70) * 3);
  }

  dibujo.combate.camara = function (c) {
    if (JUEGO.vertical) seguirALosDos(c);
    else if (JUEGO.entrada.tactil) c.translate(0, -36); // sube el piso para que los botones no tapen nada
    sacudir(c);
  };
}
