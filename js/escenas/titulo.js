/* TÍTULO: elegir espacio de guardado y héroe. */
JUEGO.escenas.titulo = (() => {
  const { el } = JUEGO, T = JUEGO.datos.textos;
  let cerrar;

  function ficha(n) {
    const p = JUEGO.guardado.leer(n);
    if (!p) return el('li', { class: 'espacio' },
      el('div', {}, el('strong', {}, 'Espacio ' + n), el('span', {}, 'Vacío')),
      el('div', { class: 'fila' },
        el('button', { class: 'boton', type: 'button', onclick: () => elegirHeroe(n) }, 'Nueva partida'),
        el('button', { class: 'boton suave', type: 'button', onclick: () => JUEGO.guardado.importar(n, () => JUEGO.ir('isla')) }, 'Cargar archivo')));
    const j = JUEGO.datos.joya, listo = p.fragmentos.reduce((s, i) => s + (j.fragmentos[i - 1] || 0), 0);
    return el('li', { class: 'espacio' },
      el('div', {}, el('strong', {}, T.heroes[p.heroe]), el('span', {}, listo ? JUEGO.fraccionHTML(`${listo}/${j.partes}`) : 'Sin fragmentos', listo ? ' de la Joya' : '', `, ${Math.max(1, Math.round(p.segundos / 60))} min`)),
      el('div', { class: 'fila' },
        el('button', { class: 'boton', type: 'button', onclick: () => { if (JUEGO.entrada.tactil) JUEGO.menu.completa(true); JUEGO.partida = p; JUEGO.ir('isla'); } }, 'Continuar'),
        el('button', { class: 'boton suave', type: 'button', onclick: () => JUEGO.ui.confirmar('Borrar partida', `¿Borrar la partida de ${T.heroes[p.heroe]}? No se puede recuperar.`, 'Borrar', () => { JUEGO.guardado.borrar(n); JUEGO.ir('titulo'); }) }, 'Borrar')));
  }

  function elegirHeroe(n) {
    const boton = id => {
      const c = el('canvas', { width: 240, height: 240 }), x = c.getContext('2d');
      x.scale(5, 5); JUEGO.dibujo.persona(x, 24, 43, id);
      return el('button', { class: 'heroe', type: 'button', onclick: () => { if (JUEGO.entrada.tactil) JUEGO.menu.completa(true); quitar(); JUEGO.partida = JUEGO.guardado.nueva(n, id); JUEGO.guardado.guardar(false); JUEGO.ir('intro'); } }, c, T.heroes[id]);
    };
    const quitar = JUEGO.ui.ventana('¿Con quién quieres jugar?', el('div', { class: 'fila centro' }, Object.keys(T.heroes).map(boton)), { clase: 'pequena' });
  }

  return {
    entrar() {
      JUEGO.partida = null; JUEGO.audio.musica('titulo');
      cerrar = JUEGO.ui.abrir(el('section', { class: 'titulo' },
        el('h1', {}, T.titulo), el('p', {}, T.subtitulo),
        el('ul', {}, Array.from({ length: JUEGO.guardado.ESPACIOS }, (_, i) => ficha(i + 1))), JUEGO.menu.opciones()));
    },
    salir() { cerrar(); },
    dibujar(c) { JUEGO.encuadrar(c, { centro: 482, ancho: 400, suelo: 330, donde: .43 }, () => JUEGO.escenas.intro.cuadros.portada(c, JUEGO.tiempo)); }
  };
})();
