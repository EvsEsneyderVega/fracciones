/* Cómo se pinta cada tipo de cosa del mapa: pintor(lienzo, cosa, segundos).
   Lo que no está aquí usa "otra", que busca el dibujo con el mismo nombre en dibujo/cosas. */
{
  const { dibujo, mundo } = JUEGO;

  const { cosas } = dibujo;

  Object.assign(dibujo.exploracion.pintores, {
    heroe(c, e) {
      const { salto, dir, andar } = mundo.heroe;
      const { heroe } = JUEGO.partida;
      if (!salto) return dibujo.persona(c, e.x, e.y, heroe, dir, andar);
      dibujo.sombra(c, e.x, e.y - 1, 8);
      dibujo.persona(c, e.x, e.y - Math.sin(salto.t * Math.PI) * 70, heroe, dir, 0.14);
    },

    /* Miran al héroe cuando se acerca por un lado */
    personaje(c, e) {
      const lejos = Math.abs(mundo.heroe.x - e.x);
      const dir = lejos < 70 && lejos > 18 ? (mundo.heroe.x > e.x ? 'der' : 'izq') : 'abajo';
      dibujo.persona(c, e.x, e.y, e.aspecto, dir);
    },

    enemigo(c, e, t) {
      const ficha = JUEGO.datos.enemigos[e.enemigo];
      dibujo.sombra(c, e.x, e.y - 1, 14);
      c.globalAlpha = mundo.dormidos[e.id] > 0 ? 0.45 : 1;
      dibujo.enemigo(c, e.x, e.y - (ficha.dibujo === 'murcielago' ? 8 : 0), ficha, t, {
        mira: mundo.heroe.x > e.x ? 1 : -1,
        escala: ficha.jefe ? 0.75 : 0.8,
      });
      c.globalAlpha = 1;
    },

    altar: (c, e, t) => cosas.altar(c, e.x, e.y, t, JUEGO.hecho('altar:' + e.id)),
    mural: (c, e, t) => cosas[e.aspecto || 'mural'](c, e.x, e.y, t, JUEGO.hecho('mural:' + e.id)),
    cofre: (c, e, t) => {
      const { color } = JUEGO.datos.llaves[e.llave];
      cosas.cofre(c, e.x, e.y, t, JUEGO.hecho('cofre:' + e.id), color, e.final);
    },
    recoger: (c, e, t) => cosas.manzana(c, e.x, e.y, t),
    H: (c, e) => cosas.H(c, e.x, e.arriba),
    T: (c, e, t) => cosas.T(c, e.x, e.y, Math.sin(t * 1.3 + e.x)), // el viento mueve las hojas
    P: (c, e, t) => cosas.P(c, e.x, e.y, Math.sin(t * 1.3 + e.x)),
    otra: (c, e, t) => cosas[e.tipo](c, e.x, e.y, t),
  });
}
