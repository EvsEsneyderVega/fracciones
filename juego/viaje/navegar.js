/* Avanza el barco. Al llegar, cambia de isla. */
{
  const { viaje } = JUEGO;

  viaje.navegar = function (dt) {
    viaje.trayecto.t += dt / 1.8;
    if (viaje.trayecto.t < 1) return;
    JUEGO.partida.isla = JUEGO.datos.mapa[viaje.trayecto.a].id;
    JUEGO.guardado.guardar(false);
    JUEGO.ir('isla');
  };
}
