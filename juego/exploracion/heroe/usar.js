/* Busca lo que está cerca, lo anuncia en el botón táctil y lo usa si se presiona. */
{
  const { exploracion, mundo, pantalla } = JUEGO;

  function anunciar() {
    const palabra = exploracion.palabra(mundo.cerca);
    if (pantalla.botonUsar.textContent !== palabra) pantalla.botonUsar.textContent = palabra;
    pantalla.botonUsar.classList.toggle('apagado', !mundo.cerca);
  }

  exploracion.usarLoCercano = function () {
    const cerca = (mundo.cerca = exploracion.buscarCerca());
    anunciar();
    if (!cerca || !JUEGO.entrada.tocada('accion')) return;
    exploracion.guardarPosicion();
    exploracion.acciones[cerca.tipo](cerca);
  };
}
