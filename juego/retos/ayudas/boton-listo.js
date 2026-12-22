/* Botón "Listo". La ventana de retos lo mueve a la fila de abajo. */
{
  const { el, retos } = JUEGO;

  /* juego/retos/abrir.js lo mueve a la fila de abajo, junto a "Escuchar" */
  retos.botonListo = function (texto, f) {
    return el('button', { class: 'boton listo', type: 'button', onclick: f }, texto);
  };
}
