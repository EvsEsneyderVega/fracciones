/* Cambio de escena. Una escena es un objeto con:
     entrar(datos)    al empezar
     actualizar(dt)   en cada cuadro, si no hay ventanas abiertas
     dibujar(c)       en cada cuadro
     salir()          al terminar
     hud              true si muestra los botones de juego
     vistaAlta        true si llena toda la pantalla en un celular horizontal */
{
  const { pantalla } = JUEGO;

  JUEGO.escena = null; // la escena actual

  JUEGO.ir = function (nombre, datos) {
    JUEGO.escena?.salir?.();
    const escena = (JUEGO.escena = JUEGO.escenas[nombre]);
    pantalla.bajarTelon();
    JUEGO.entrada.limpiar();
    pantalla.escenario.dataset.escena = nombre;
    pantalla.hud.hidden = !escena.hud;
    pantalla.tactil.hidden = !(escena.hud && JUEGO.entrada.tactil);
    JUEGO.usarColores(escena.hud ? JUEGO.datos.islas[JUEGO.partida.isla].colores : null);
    pantalla.ajustar();
    escena.entrar(datos || {});
  };
}
