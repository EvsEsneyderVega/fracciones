/* MENÚ DE PAUSA y opciones de sonido. */
JUEGO.menu = (() => {
  const { el } = JUEGO;
  const interruptor = (clave, texto) => {
    const b = el('button', { class: 'interruptor', type: 'button', role: 'switch', onclick: () => { JUEGO.audio.ajustar(clave, !JUEGO.audio.ajustes[clave]); pintar(); JUEGO.audio.sonar('boton'); } });
    const pintar = () => { const s = JUEGO.audio.ajustes[clave]; b.setAttribute('aria-checked', s); b.replaceChildren(el('span', {}, texto), el('strong', {}, s ? 'Sí' : 'No')); };
    pintar(); return b;
  };
  const opciones = () => el('div', { class: 'opciones' }, interruptor('musica', 'Música'), interruptor('efectos', 'Efectos'), interruptor('voz', 'Leer en voz alta'));
  const controles = () => el('dl', { class: 'controles' },
    ...[['Moverse', 'Flechas o WASD'], ['Hablar, abrir, usar', 'Espacio, Enter o E'], ['Saltar (combate)', 'Espacio, ↑ o W'], ['Rayo simple / doble', 'Z / X, o J / K'], ['Mochila', 'I']]
      .flatMap(([a, b]) => [el('dt', {}, a), el('dd', {}, b)]));

  function pausa(huir) {
    const boton = (t, f, c = '') => el('button', { class: 'boton ' + c, type: 'button', onclick: f }, t);
    const cerrar = JUEGO.ui.ventana('Pausa', el('div', { class: 'pausa' },
      el('div', { class: 'columna' },
        boton('Seguir jugando', () => cerrar()),
        huir && boton('Huir del combate', () => { cerrar(); huir(); }, 'suave'),
        !huir && boton('Guardar avance', () => JUEGO.guardado.guardar(true), 'suave'),
        boton('Guardar en archivo', () => JUEGO.guardado.exportar(), 'suave'),
        boton('Ir al título', () => { JUEGO.guardado.guardar(false); JUEGO.ui.cerrarTodo(); JUEGO.ir('titulo'); }, 'suave')),
      el('div', { class: 'columna' }, opciones(), controles())), { clase: 'media' });
  }
  return { pausa, opciones };
})();
