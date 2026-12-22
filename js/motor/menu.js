/* MENÚ DE PAUSA y opciones de sonido. */
JUEGO.menu = (() => {
  const { el } = JUEGO;
  const interruptor = (clave, texto) => {
    const b = el('button', { class: 'interruptor', type: 'button', role: 'switch', onclick: () => { JUEGO.audio.ajustar(clave, !JUEGO.audio.ajustes[clave]); pintar(); JUEGO.audio.sonar('boton'); } });
    const pintar = () => { const s = JUEGO.audio.ajustes[clave]; b.setAttribute('aria-checked', s); b.replaceChildren(el('span', {}, texto), el('strong', {}, s ? 'Sí' : 'No')); };
    pintar(); return b;
  };
  /* Cambia entre fácil, normal y difícil. Vale desde el próximo combate. */
  const dificultad = () => {
    const D = JUEGO.datos.dificultad, ids = Object.keys(D), b = el('button', { class: 'interruptor', type: 'button', onclick: () => {
      JUEGO.partida.dificultad = ids[(ids.indexOf(JUEGO.dificultad()) + 1) % ids.length]; JUEGO.guardado.guardar(false); pintar(); JUEGO.audio.sonar('boton');
    } });
    const pintar = () => b.replaceChildren(el('span', {}, 'Dificultad'), el('strong', {}, D[JUEGO.dificultad()].nombre));
    pintar(); return b;
  };
  const opciones = () => el('div', { class: 'opciones' }, interruptor('musica', 'Música'), interruptor('efectos', 'Efectos'), interruptor('voz', 'Leer en voz alta'));
  const controles = () => el('dl', { class: 'controles' },
    ...[['Moverse', 'Flechas o WASD'], ['Hablar, abrir, usar', 'Espacio, Enter o E'], ['Saltar (combate)', 'Espacio, ↑ o W'], ['Rayo simple / doble', 'Z / X, o J / K'], ['Mochila', 'I']]
      .flatMap(([a, b]) => [el('dt', {}, a), el('dd', {}, b)]));

  /* Pantalla completa: en el celular quita las barras del navegador */
  const puedeCompleta = () => !!document.documentElement.requestFullscreen;
  function completa(activar = !document.fullscreenElement) {
    if (!puedeCompleta() || activar === !!document.fullscreenElement) return;
    (activar ? document.documentElement.requestFullscreen({ navigationUI: 'hide' }) : document.exitFullscreen()).catch(() => { /* el navegador no quiso: se juega igual */ });
  }

  function pausa(huir) {
    const boton = (t, f, c = '') => el('button', { class: 'boton ' + c, type: 'button', onclick: f }, t);
    const cerrar = JUEGO.ui.ventana('Pausa', el('div', { class: 'pausa' },
      el('div', { class: 'columna' },
        boton('Seguir jugando', () => cerrar()),
        huir && boton('Huir del combate', () => { cerrar(); huir(); }, 'suave'),
        !huir && boton('Guardar avance', () => JUEGO.guardado.guardar(true), 'suave'),
        puedeCompleta() && boton('Pantalla completa', () => { completa(); cerrar(); }, 'suave'),
        boton('Guardar en archivo', () => JUEGO.guardado.exportar(), 'suave'),
        boton('Ir al título', () => { JUEGO.guardado.guardar(false); JUEGO.ui.cerrarTodo(); JUEGO.ir('titulo'); }, 'suave')),
      el('div', { class: 'columna' }, !huir && dificultad(), opciones(), controles())), { clase: 'media' });
  }
  return { pausa, opciones, completa };
})();
