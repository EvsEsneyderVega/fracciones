/* RETOS de los altares. Las preguntas están en datos/retos_tercero.js
   Para inventar un tipo nuevo, agrega una función a "tipos". Recibe el reto y
   responder(bien, detalle), y devuelve lo que se muestra. */
JUEGO.retos = (() => {
  const { el } = JUEGO;

  const tipos = {
    elegirFigura(r, responder) {
      return el('div', { class: 'opciones-reto' }, r.opciones.map((f, i) =>
        el('button', { class: 'opcion', type: 'button', 'aria-label': 'Figura ' + (i + 1), onclick: e => responder(i === r.correcta, e.currentTarget) }, JUEGO.figura(f))));
    },
    elegirFraccion(r, responder) {
      return el('div', {}, el('div', { class: 'figura-grande' }, JUEGO.figura(r.figura)),
        el('div', { class: 'opciones-reto' }, r.opciones.map(o => el('button', { class: 'opcion numero', type: 'button', onclick: e => responder(o === r.correcta, e.currentTarget) }, JUEGO.fraccionHTML(o)))));
    },
    pintar(r, responder) {
      let n = 0; const quiero = JUEGO.frac.leer(r.objetivo).n;
      return el('div', {}, el('div', { class: 'figura-grande tocable' }, JUEGO.figura({ forma: r.forma, partes: r.partes }, k => { n = k; JUEGO.audio.sonar('encajar'); })),
        el('div', { class: 'fila centro' }, el('button', { class: 'boton', type: 'button', onclick: () => responder(n === quiero) }, 'Listo')));
    },
    cortar(r, responder) {
      const N = r.partes, INICIO = { 2: [28], 3: [18, 72], 4: [14, 40, 86] };
      const cortes = (INICIO[N] || Array.from({ length: N - 1 }, (_, i) => (i + 1) * 60 / N)).slice(), MARGEN = 3.5;
      const tronco = el('div', { class: 'tronco' }), trozos = cortes.concat(0).map(() => el('span', { class: 'trozo' }));
      const poner = (i, v) => { cortes[i] = JUEGO.limitar(v, (cortes[i - 1] ?? 0) + 5, (cortes[i + 1] ?? 100) - 5); dibujar(); };
      const sierras = cortes.map((_, i) => {
        const s = el('button', { class: 'sierra', type: 'button', 'aria-label': 'Corte ' + (i + 1) });
        s.addEventListener('pointerdown', e => s.setPointerCapture(e.pointerId));
        s.addEventListener('pointermove', e => { if (!s.hasPointerCapture(e.pointerId)) return; const b = tronco.getBoundingClientRect(); poner(i, (e.clientX - b.left) / b.width * 100); });
        s.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.code]; if (d) { e.preventDefault(); poner(i, cortes[i] + d); } });
        return s;
      });
      const medidas = () => [...cortes, 100].map((v, i) => v - (cortes[i - 1] ?? 0));
      function dibujar() { medidas().forEach((m, i) => { trozos[i].style.width = m + '%'; trozos[i].className = 'trozo'; }); sierras.forEach((s, i) => { s.style.left = cortes[i] + '%'; }); }
      tronco.append(...trozos, ...sierras); dibujar();
      return el('div', {}, tronco, el('div', { class: 'fila centro' }, el('button', { class: 'boton', type: 'button', onclick: () => {
        const m = medidas(), bien = m.every(x => Math.abs(x - 100 / N) <= MARGEN);
        if (bien) { cortes.forEach((_, i) => { cortes[i] = 100 * (i + 1) / N; }); dibujar(); trozos.forEach(t => t.classList.add('justo')); }
        else { trozos[m.indexOf(Math.max(...m))].classList.add('grande'); trozos[m.indexOf(Math.min(...m))].classList.add('chico'); }
        responder(bien);
      } }, 'Cortar')));
    }
  };

  function abrir(lista, alCompletar) {
    let i = 0, resuelto = false;
    const cuerpo = el('div', { class: 'reto' });
    const cerrar = JUEGO.ui.ventana('Altar de fracciones', cuerpo, { clase: 'media' });
    function mostrar() {
      const r = JUEGO.datos.retos[lista[i]]; resuelto = false;
      const mensaje = el('p', { class: 'mensaje', 'aria-live': 'polite' });
      const seguir = el('button', { class: 'boton', type: 'button', hidden: true, onclick: () => { if (++i < lista.length) mostrar(); else { cerrar(); alCompletar(); } } }, 'Seguir');
      const zona = tipos[r.tipo](r, (bien, detalle) => {
        if (resuelto) return;
        zona.querySelectorAll('.mal').forEach(m => m.classList.remove('mal'));
        JUEGO.audio.sonar(bien ? 'bien' : 'error'); detalle?.classList.add(bien ? 'bien' : 'mal');
        mensaje.className = 'mensaje ' + (bien ? 'bien' : 'mal'); mensaje.replaceChildren(...JUEGO.textoHTML(bien ? '¡Muy bien!' : r.ayuda));
        if (bien) { resuelto = true; zona.classList.add('resuelto'); zona.inert = true; seguir.hidden = false; seguir.focus(); }
      });
      cuerpo.replaceChildren(el('p', { class: 'pregunta' }, ...JUEGO.textoHTML(r.pregunta), el('span', { class: 'paso' }, `${i + 1} de ${lista.length}`)), zona,
        el('div', { class: 'pie' }, mensaje, el('div', { class: 'fila' }, el('button', { class: 'boton suave', type: 'button', onclick: () => JUEGO.audio.decir(r.pregunta) }, 'Escuchar'), seguir)));
      cuerpo.querySelector('button')?.focus({ preventScroll: true });
      if (JUEGO.audio.ajustes.voz) JUEGO.audio.decir(r.pregunta);
    }
    mostrar();
  }
  return { abrir, tipos };
})();
