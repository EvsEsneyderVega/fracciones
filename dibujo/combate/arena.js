/* Pinta el escenario y todo lo que hay en él, de atrás hacia adelante. */
{
  const { color, combate, dibujo, pelea } = JUEGO;

  const pintar = dibujo.combate;

  function plataformas(c) {
    const relleno = pelea.ficha.fondo === 'bosque' ? color.pasto : color.roca2;
    for (const p of pelea.plataformas)
      dibujo.caja(c, p.x, p.y, p.w, 13, 4, relleno, color.linea, 2);
  }

  pintar.arena = function (c, t) {
    const vencido = pelea.estado === 'victoria' || pelea.estado === 'fin';
    dibujo.fondos[pelea.ficha.fondo](c, t);
    plataformas(c);
    dibujo.sombra(c, pelea.heroe.x, combate.SUELO, 15);
    if (!vencido) {
      pintar.enemigo(c, t);
      pintar.avisos(c, t);
    }
    pintar.heroe(c, t);
    pintar.rayos(c);
    pintar.ataques(c, t);
    pintar.particulas(c);
  };
}
