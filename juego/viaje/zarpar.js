/* Volver a la isla o navegar a otra. */
{
  const { viaje } = JUEGO;

  viaje.volver = function () {
    JUEGO.ir('isla');
  };
  viaje.zarpar = function () {
    if (viaje.elegida === viaje.actual()) return viaje.volver();
    viaje.trayecto = { de: viaje.actual(), a: viaje.elegida, t: 0 };
    viaje.cerrar();
    viaje.cerrar = null;
    JUEGO.audio.sonar('salto');
  };
}
