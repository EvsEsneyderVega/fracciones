/* Los botones "Mochila" y "Menú" de la barra de arriba. */
{
  const { pantalla, ui } = JUEGO;

  const alTocar = (boton, abrir) =>
    boton.addEventListener('click', () => {
      boton.blur();
      if (!ui.hayCapa()) abrir();
    });

  alTocar(pantalla.botonMochila, () => JUEGO.inventario.abrir());
  alTocar(pantalla.botonMenu, () => JUEGO.menu.pausa(JUEGO.escena.huir));
}
