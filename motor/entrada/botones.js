/* Botones táctiles. */
{
  const { entrada } = JUEGO;

  document.querySelectorAll('#tactil button[data-accion]').forEach((b) => {
    const a = b.dataset.accion;
    const acciones = [a];
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      acciones.forEach(entrada.bajar);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) =>
      b.addEventListener(t, () => acciones.forEach((x) => entrada.activas.delete(x))),
    );
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  });
}
