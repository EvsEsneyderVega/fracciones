/* El velo oscuro que se aclara al cambiar de escena. */
{
  const { pantalla } = JUEGO;

  let velo = 0;

  pantalla.bajarTelon = () => {
    velo = 1;
  };

  pantalla.dibujarTelon = function (c, dt) {
    if (velo <= 0) return;
    velo = Math.max(0, velo - dt * 2.4);
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.fillStyle = `rgba(43,33,64,${velo})`;
    c.fillRect(0, 0, JUEGO.ANCHO, JUEGO.ALTO);
  };
}
