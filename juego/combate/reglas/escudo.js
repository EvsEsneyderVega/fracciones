/* Después de cada golpe el enemigo queda protegido un momento y los rayos rebotan.
   Devuelve true si el rayo rebotó. */
{
  const { combate, pelea } = JUEGO;

  combate.rebotaEnEscudo = function (rayo) {
    if (pelea.enemigo.escudo <= 0) return false;
    combate.explotar(rayo.x, rayo.y, '#a5e8ef', 5);
    JUEGO.audio.sonar('paso');
    if (!JUEGO.hecho('tutorial:escudo')) {
      JUEGO.marcar('tutorial:escudo');
      JUEGO.ui.aviso(JUEGO.datos.textos.escudo);
    }
    return true;
  };
}
