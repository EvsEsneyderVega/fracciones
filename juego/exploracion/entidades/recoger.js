/* Recoge lo que está en el suelo al pasar por encima. */
{
  const { exploracion, mundo } = JUEGO;

  exploracion.recoger = function () {
    for (const e of [...mundo.cosas]) {
      if (e.tipo !== 'recoger') continue;
      if (Math.hypot(e.x - mundo.heroe.x, e.y - mundo.heroe.y) >= 22) continue;
      mundo.cosas.splice(mundo.cosas.indexOf(e), 1);
      JUEGO.audio.sonar('encajar');
      JUEGO.ui.aviso(JUEGO.inventario.dar(e.recompensa));
      JUEGO.marcar(e.id);
    }
  };
}
