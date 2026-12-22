/* Un cuadro del juego: primero la lógica, después el dibujo. dt en segundos. */
{
  const { entrada, pantalla, ui } = JUEGO;

  /* Botones de mochila y menú: sirven en la isla y en el combate */
  function atenderMenus(escena) {
    if (entrada.tocada('menu')) JUEGO.menu.pausa(escena.huir);
    else if (entrada.tocada('mochila') && !escena.huir) JUEGO.inventario.abrir();
  }

  function actualizar(escena, dt) {
    if (ui.hayCapa()) return; // con una ventana abierta el juego espera
    if (escena.hud) {
      JUEGO.partida.segundos += dt;
      atenderMenus(escena);
      if (ui.hayCapa()) return;
    }
    escena.actualizar?.(dt);
  }

  function dibujar(c, dt) {
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.clearRect(0, 0, JUEGO.ANCHO, JUEGO.ALTO);
    JUEGO.escena.dibujar(c);
    pantalla.dibujarTelon(c, dt);
  }

  JUEGO.cuadro = function (dt) {
    JUEGO.tiempo += dt;
    actualizar(JUEGO.escena, dt);
    entrada.finDeCuadro();
    dibujar(pantalla.pincel, dt);
  };
}
