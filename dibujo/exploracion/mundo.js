/* Pinta la isla completa, de atrás hacia adelante. */
{
  const { dibujo, mundo } = JUEGO;

  const pintar = dibujo.exploracion;

  pintar.mundo = function (c, t) {
    const { camara } = mundo;
    c.save();
    c.translate(-Math.round(camara.x * 2) / 2, -Math.round(camara.y * 2) / 2);
    pintar.suelo(c, t);
    pintar.cosas(c, t);
    if (mundo.isla.oscuro) pintar.oscuridad(c);
    if (mundo.cerca && !JUEGO.ui.hayCapa()) pintar.burbuja(c, t, mundo.cerca);
    c.restore();
  };
}
