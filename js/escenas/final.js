/* FINAL de la isla: aparece Quebranto y se muestra el avance de la Joya. */
JUEGO.escenas.final = (() => {
  const { el } = JUEGO; let cerrar;
  return {
    entrar() { JUEGO.audio.musica('titulo'); JUEGO.ui.dialogo('Quebranto', JUEGO.datos.islas[JUEGO.partida.isla].dialogoFinal || JUEGO.datos.textos.final, resumen); },
    salir() { cerrar?.(); cerrar = null; },
    dibujar(c) {
      const D = JUEGO.dibujo, t = JUEGO.tiempo, fragmento = Object.values(JUEGO.datos.islas[JUEGO.partida.isla].entidades).find(e => e.final).recompensa.fragmento;
      JUEGO.encuadrar(c, { centro: 315, ancho: 480, suelo: 300, donde: .62 }, () => {
        JUEGO.escenas.intro.cuadros.islas(c, 9 + t * .2);
        D.hechicero(c, 470, 220, t, 1.4); D.persona(c, 150, 262, JUEGO.partida.heroe, 'der', 0, 2.2); c.save(); c.translate(150, 150 + Math.sin(t * 2) * 4); D.poli(c, [[0, 16], [-9, -14], [9, -14]], JUEGO.color.joya[fragmento - 1], JUEGO.color.linea, 2); c.restore();
      });
    }
  };
  function resumen() {
    const p = JUEGO.partida, isla = JUEGO.datos.islas[p.isla], faltan = JUEGO.datos.joya.fragmentos.length - p.fragmentos.length;
    cerrar = JUEGO.ui.ventana('¡Isla completada!', el('div', { class: 'resumen' }, JUEGO.inventario.lienzoJoya(120),
      el('div', {}, el('p', {}, el('strong', {}, isla.nombre)), el('p', {}, ...JUEGO.textoHTML(JUEGO.inventario.cuentaJoya() + '.')), el('p', {}, `Tiempo de juego: ${Math.max(1, Math.round(p.segundos / 60))} min`), el('p', {}, faltan === 1 ? 'Falta 1 fragmento.' : `Faltan ${faltan} fragmentos.`),
        el('div', { class: 'fila' }, el('button', { class: 'boton', type: 'button', onclick: () => JUEGO.ir('isla') }, 'Seguir explorando'), el('button', { class: 'boton suave', type: 'button', onclick: () => JUEGO.ir('mapa') }, 'Ver el mapa')))), { clase: 'media', cerrable: false });
  }
})();
