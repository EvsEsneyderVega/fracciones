/* Abrir el mapa de viaje. */
{
  const { exploracion } = JUEGO;

  exploracion.acciones.barco = function () {
    JUEGO.ir('mapa');
  };
}
