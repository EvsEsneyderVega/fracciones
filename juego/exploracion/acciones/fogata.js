/* Descansar y guardar. */
{
  const { exploracion } = JUEGO;

  exploracion.acciones.fogata = function () {
    const p = JUEGO.partida;
    const lleno = p.vida >= p.corazones;
    p.vida = p.corazones;
    JUEGO.guardado.guardar(false);
    JUEGO.audio.sonar('bien');
    JUEGO.ui.dialogo('Fogata', [
      lleno
        ? 'El calor te hace sentir bien. Tu avance quedó guardado.'
        : 'Descansaste. Recuperaste todos tus corazones y tu avance quedó guardado.',
    ]);
  };
}
