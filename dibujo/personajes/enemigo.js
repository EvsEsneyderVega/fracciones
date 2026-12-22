/* Pone a un enemigo en su lugar, con su tamaño y mirando hacia donde toca. Cada dibujo está en la carpeta de su isla. */
{
  const { dibujo } = JUEGO;

  dibujo.enemigo = function (c, x, y, ficha, t, { mira = -1, escala = 1, aplastar = 0 } = {}) {
    c.save();
    c.translate(x, y);
    c.scale(-mira * escala * ficha.tamano * (1 + aplastar), escala * ficha.tamano * (1 - aplastar));
    dibujo.enemigos[ficha.dibujo](c, t, ficha.color);
    c.restore();
  };
}
