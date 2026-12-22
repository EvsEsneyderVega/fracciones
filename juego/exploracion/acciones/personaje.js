/* Hablar con alguien. */
{
  const { exploracion } = JUEGO;

  exploracion.acciones.personaje = function (e) {
    exploracion.hablar(e.dialogo);
  };
}
