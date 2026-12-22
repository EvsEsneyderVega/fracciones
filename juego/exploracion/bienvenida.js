/* Lo que se dice la primera vez que se llega a una isla. */
JUEGO.exploracion.darBienvenida = function () {
  const { isla } = JUEGO.mundo;
  if (!isla.bienvenida || JUEGO.hecho('bienvenida')) return;
  JUEGO.marcar('bienvenida');
  JUEGO.ui.dialogo(isla.nombre, isla.bienvenida);
};
