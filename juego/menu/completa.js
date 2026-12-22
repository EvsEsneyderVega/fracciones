/* Pantalla completa. */
{
  const { menu } = JUEGO;

  /* Pantalla completa: en el celular quita las barras del navegador */
  menu.puedeCompleta = () => !!document.documentElement.requestFullscreen;
  menu.completa = function (activar = !document.fullscreenElement) {
    if (!menu.puedeCompleta() || activar === !!document.fullscreenElement) return;
    (activar
      ? document.documentElement.requestFullscreen({ navigationUI: 'hide' })
      : document.exitFullscreen()
    ).catch(() => {
      /* el navegador no quiso: se juega igual */
    });
  };
}
