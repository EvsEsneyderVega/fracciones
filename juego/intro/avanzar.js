/* Pasar a la siguiente escena o terminar. */
{
  const { intro } = JUEGO;

  intro.siguiente = function () {
    JUEGO.audio.sonar('paso');
    if (++intro.escena < JUEGO.datos.intro.length) intro.mostrar();
    else intro.terminar();
  };
  intro.terminar = function () {
    JUEGO.ir('isla');
  };
}
