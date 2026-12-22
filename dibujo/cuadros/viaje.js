/* El héroe zarpa. */
{
  const { dibujo } = JUEGO;

  dibujo.cuadros.viaje = function (c, t) {
    dibujo.paisaje.cielo(c, '#ff9a76', '#ffe2a8');
    dibujo.elipse(c, 500, 190, 44, 44, '#fff4d9', null);
    dibujo.paisaje.mar(c, 200, t);
    dibujo.paisaje.isla(c, 500, 212, 96, 0);
    for (let i = 0; i < 4; i++) dibujo.cosas.T(c, 462 + i * 24, 206 + (i % 2) * 5);
    const x = 90 + Math.min(200, t * 26);
    const o = Math.sin(t * 1.6) * 3;
    c.save();
    c.translate(x, 288 + o);
    c.scale(1.9, 1.9);
    dibujo.cosas.barco(c, 0, 0, t);
    dibujo.persona(c, 15, -12, JUEGO.partida?.heroe || 'alba', 'der');
    c.restore();
  };
}
