/* ENTRADA: teclado y botones táctiles.
   pulsada('izq')  -> se mantiene presionada
   tocada('accion') -> se acaba de presionar (se consume al leerla) */
JUEGO.entrada = (() => {
  const TECLAS = {
    ArrowLeft: ['izq'], KeyA: ['izq'],
    ArrowRight: ['der'], KeyD: ['der'],
    ArrowUp: ['arriba', 'saltar'], KeyW: ['arriba', 'saltar'],
    ArrowDown: ['abajo'], KeyS: ['abajo'],
    Space: ['accion', 'saltar'], Enter: ['accion'], KeyE: ['accion'],
    KeyZ: ['ataque1'], KeyJ: ['ataque1'],
    KeyX: ['ataque2'], KeyK: ['ataque2'],
    KeyI: ['mochila'], Escape: ['menu'], KeyP: ['menu']
  };
  const activas = new Set(), nuevas = new Set();
  const bajar = a => { if (!activas.has(a)) nuevas.add(a); activas.add(a); };
  const limpiar = () => { activas.clear(); nuevas.clear(); };

  addEventListener('keydown', e => {
    const acciones = TECLAS[e.code];
    if (!acciones || e.ctrlKey || e.metaKey || e.altKey) return;
    if (JUEGO.ui.hayCapa()) {            // hay una ventana abierta: el juego no recibe teclas
      if (e.repeat && (e.code === 'Enter' || e.code === 'Space')) e.preventDefault();
      return;
    }
    e.preventDefault();
    if (!e.repeat) acciones.forEach(bajar);
  });
  addEventListener('keyup', e => (TECLAS[e.code] || []).forEach(a => activas.delete(a)));
  addEventListener('blur', limpiar);

  document.querySelectorAll('#tactil button[data-accion]').forEach(b => {
    const a = b.dataset.accion;
    const acciones = [a];
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); acciones.forEach(bajar); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t =>
      b.addEventListener(t, () => acciones.forEach(x => activas.delete(x))));
    b.addEventListener('contextmenu', e => e.preventDefault());
  });

  /* Cruceta: se apoya el dedo y se desliza, sin levantarlo, para cambiar de dirección.
     En la isla tiene 8 direcciones; en combate, solo izquierda y derecha. */
  const cruceta = document.getElementById('cruceta'), DIRECCIONES = ['izq', 'der', 'arriba', 'abajo'];
  function apuntar(quiero) {
    DIRECCIONES.forEach(d => quiero.includes(d) ? bajar(d) : activas.delete(d));
    cruceta.querySelectorAll('[data-dir]').forEach(f => f.classList.toggle('activa', quiero.includes(f.dataset.dir)));
  }
  function mover(e) {
    const r = cruceta.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    if (document.getElementById('escenario').dataset.escena === 'combate') return apuntar([x < 0 ? 'izq' : 'der']);
    if (Math.hypot(x, y) < .1) return apuntar([]);
    const g = Math.atan2(y, x), quiero = [], c = Math.cos(g), s = Math.sin(g);
    if (Math.abs(c) > .42) quiero.push(c > 0 ? 'der' : 'izq');
    if (Math.abs(s) > .42) quiero.push(s > 0 ? 'abajo' : 'arriba');
    apuntar(quiero);
  }
  cruceta.addEventListener('pointerdown', e => { e.preventDefault(); cruceta.setPointerCapture(e.pointerId); mover(e); });
  cruceta.addEventListener('pointermove', e => { if (cruceta.hasPointerCapture(e.pointerId)) mover(e); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => cruceta.addEventListener(t, () => apuntar([])));
  cruceta.addEventListener('contextmenu', e => e.preventDefault());

  return {
    pulsada: a => activas.has(a),
    tocada: a => nuevas.delete(a),
    finDeCuadro: () => nuevas.clear(),
    limpiar,
    tactil: matchMedia('(pointer: coarse)').matches
  };
})();
