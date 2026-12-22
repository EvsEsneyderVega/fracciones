/* Leer un letrero. */
{
  const { exploracion } = JUEGO;

  exploracion.acciones.letrero = function (e) {
    exploracion.hablar(e.dialogo);
  };
}
