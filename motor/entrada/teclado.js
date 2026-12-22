/* Teclas del juego. */
{
  const { entrada } = JUEGO;

  entrada.TECLAS = {
    ArrowLeft: ['izq'],
    KeyA: ['izq'],
    ArrowRight: ['der'],
    KeyD: ['der'],
    ArrowUp: ['arriba', 'saltar'],
    KeyW: ['arriba', 'saltar'],
    ArrowDown: ['abajo'],
    KeyS: ['abajo'],
    Space: ['accion', 'saltar'],
    Enter: ['accion'],
    KeyE: ['accion'],
    KeyZ: ['ataque1'],
    KeyJ: ['ataque1'],
    KeyX: ['ataque2'],
    KeyK: ['ataque2'],
    KeyI: ['mochila'],
    Escape: ['menu'],
    KeyP: ['menu'],
  };
  addEventListener('keydown', (e) => {
    const acciones = entrada.TECLAS[e.code];
    if (!acciones || e.ctrlKey || e.metaKey || e.altKey) return;
    if (JUEGO.ui.hayCapa()) {
      // hay una ventana abierta: el juego no recibe teclas
      if (e.repeat && (e.code === 'Enter' || e.code === 'Space')) e.preventDefault();
      return;
    }
    e.preventDefault();
    if (!e.repeat) acciones.forEach(entrada.bajar);
  });
  addEventListener('keyup', (e) =>
    (entrada.TECLAS[e.code] || []).forEach((a) => entrada.activas.delete(a)),
  );
  addEventListener('blur', entrada.limpiar);
}
