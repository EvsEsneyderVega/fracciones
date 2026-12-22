/* Mensaje corto que se va solo. */
{
  const { el, ui } = JUEGO;

  ui.aviso = function (texto) {
    const a = el('p', {}, ...JUEGO.textoHTML(texto));
    JUEGO.pantalla.avisos.append(a);
    setTimeout(() => a.remove(), 3200);
  };
}
