/* Fin de la ronda: premio y nivel. */
{
  const { boton, botonSuave, el, taller } = JUEGO;

  taller.terminar = function (id, antes) {
    const p = JUEGO.partida;
    const premio =
      (p.inventario[JUEGO.datos.taller.premio.objeto] || 0) < JUEGO.datos.taller.premioMaximo
        ? JUEGO.inventario.dar(JUEGO.datos.taller.premio) + '.'
        : '';
    JUEGO.guardado.guardar(false);
    JUEGO.audio.sonar('premio');
    const texto =
      taller.nivel(id) > antes ? `¡Subiste al nivel ${taller.nivel(id)}!` : '¡Terminaste la ronda!';
    const cerrar = JUEGO.ui.ventana(
      texto,
      [
        el(
          'p',
          {},
          `Llevas ${taller.resueltos(id)} ejercicios resueltos en ${JUEGO.datos.taller.juegos[id].nombre.toLowerCase()}. ${premio}`,
        ),
        el(
          'div',
          { class: 'fila' },
          boton('Otra ronda', () => {
            cerrar();
            taller.jugar(id);
          }),
          botonSuave('Cambiar de juego', () => {
            cerrar();
            taller.abrir(taller.juegos);
          }),
          botonSuave('Salir', () => cerrar()),
        ),
      ],
      { clase: 'pequena' },
    );
    if (JUEGO.audio.ajustes.voz) JUEGO.audio.decir(texto);
  };
}
