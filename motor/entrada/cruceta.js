/* Cruceta táctil: se apoya el dedo y se desliza. */
{
  const { entrada } = JUEGO;

  entrada.DIRECCIONES = ['izq', 'der', 'arriba', 'abajo'];
  entrada.apuntar = function (quiero) {
    entrada.DIRECCIONES.forEach((d) =>
      quiero.includes(d) ? entrada.bajar(d) : entrada.activas.delete(d),
    );
    JUEGO.pantalla.cruceta
      .querySelectorAll('[data-dir]')
      .forEach((f) => f.classList.toggle('activa', quiero.includes(f.dataset.dir)));
  };
  entrada.moverCruceta = function (e) {
    const r = JUEGO.pantalla.cruceta.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    if (document.getElementById('escenario').dataset.escena === 'combate')
      return entrada.apuntar([x < 0 ? 'izq' : 'der']);
    if (Math.hypot(x, y) < 0.1) return entrada.apuntar([]);
    const g = Math.atan2(y, x);
    const quiero = [];
    const c = Math.cos(g);
    const s = Math.sin(g);
    if (Math.abs(c) > 0.42) quiero.push(c > 0 ? 'der' : 'izq');
    if (Math.abs(s) > 0.42) quiero.push(s > 0 ? 'abajo' : 'arriba');
    entrada.apuntar(quiero);
  };
  JUEGO.pantalla.cruceta.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    JUEGO.pantalla.cruceta.setPointerCapture(e.pointerId);
    entrada.moverCruceta(e);
  });
  JUEGO.pantalla.cruceta.addEventListener('pointermove', (e) => {
    if (JUEGO.pantalla.cruceta.hasPointerCapture(e.pointerId)) entrada.moverCruceta(e);
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) =>
    JUEGO.pantalla.cruceta.addEventListener(t, () => entrada.apuntar([])),
  );
  JUEGO.pantalla.cruceta.addEventListener('contextmenu', (e) => e.preventDefault());
}
