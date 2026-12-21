/* CERRADURA: armar la llave rota con piezas que sumen exactamente 1.
   Las piezas se arrastran al molde o se tocan. El ancho de cada una es su fracción. */
JUEGO.cerradura = (() => {
  const { el } = JUEGO, F = JUEGO.frac;

  function abrir(id, alAbrir) {
    const llave = JUEGO.datos.llaves[id];
    const piezas = [...Object.values(llave.piezas), ...llave.intrusas].map((f, i) => ({ f, orden: JUEGO.dibujo.azar(i, 3) })).sort((a, b) => a.orden - b.orden);
    const molde = el('div', { class: 'molde' }), bandeja = el('div', { class: 'bandeja' }), cuenta = el('p', { class: 'cuenta', 'aria-live': 'polite' });
    const mensaje = el('p', { class: 'mensaje', 'aria-live': 'polite' }, 'Arrastra o toca las piezas para ponerlas en el molde.');
    const boton = el('button', { class: 'boton', type: 'button', onclick: probar }, 'Probar llave');
    const vista = el('div', { class: 'llave', style: `--metal:${llave.color};--brillo:${llave.brillo}` },
      el('div', { class: 'llave-cabeza' }), el('div', { class: 'llave-cuerpo' }, el('div', { class: 'hueco' }, el('span', {}, '1 entera')), molde, el('div', { class: 'marca', 'aria-hidden': 'true' }, '1')));
    let lista = false;

    piezas.forEach(p => { p.nodo = el('button', { class: 'pieza', type: 'button', style: `--v:${F.valor(F.leer(p.f))}` }, JUEGO.fraccionHTML(p.f)); bandeja.append(p.nodo); hacerMovil(p); });

    function pasar(p, alMolde) {
      if (lista) return; const foco = document.activeElement === p.nodo;
      (alMolde ? molde : bandeja).append(p.nodo); if (foco) p.nodo.focus(); JUEGO.audio.sonar('encajar'); mensaje.textContent = ''; mensaje.className = 'mensaje'; contar();
    }
    const puestas = () => [...molde.children].map(n => piezas.find(p => p.nodo === n).f);
    const suma = () => puestas().reduce((s, f) => F.sumar(s, F.leer(f)), { n: 0, d: 1 });
    function contar(resultado = '?') {
      const v = puestas(); vista.classList.toggle('pasada', F.valor(suma()) > 1);
      cuenta.replaceChildren(...(v.length ? v.flatMap((f, i) => [i ? ' + ' : '', JUEGO.fraccionHTML(f)]).concat(' = ' + resultado) : ['Junta piezas hasta formar 1.']));
    }
    function hacerMovil(p) {
      let desde = null, arrastro = false; const n = p.nodo;
      n.addEventListener('pointerdown', e => { if (lista) return; desde = [e.clientX, e.clientY]; arrastro = false; n.setPointerCapture(e.pointerId); });
      n.addEventListener('pointermove', e => {
        if (!desde) return; const dx = e.clientX - desde[0], dy = e.clientY - desde[1];
        if (Math.hypot(dx, dy) > 7) arrastro = true; if (arrastro) { n.classList.add('volando'); n.style.transform = `translate(${dx}px,${dy}px)`; }
      });
      const soltar = e => {
        if (!desde) return; desde = null; n.classList.remove('volando'); n.style.transform = ''; if (!arrastro || e.type !== 'pointerup') return;
        const b = vista.getBoundingClientRect(), dentro = e.clientX > b.left - 20 && e.clientX < b.right + 20 && e.clientY > b.top - 30 && e.clientY < b.bottom + 30;
        if (dentro !== (n.parentNode === molde)) pasar(p, dentro);
      };
      n.addEventListener('pointerup', soltar); n.addEventListener('pointercancel', soltar);
      n.addEventListener('click', e => { if (arrastro && e.detail) { arrastro = false; return; } pasar(p, n.parentNode !== molde); });
    }
    function decir(texto, clase) { mensaje.className = 'mensaje ' + clase; mensaje.replaceChildren(...JUEGO.textoHTML(texto)); if (JUEGO.audio.ajustes.voz) JUEGO.audio.decir(texto); }
    function probar() {
      if (lista) { cerrar(); return alAbrir(); }
      const s = suma();
      if (s.n === s.d) {
        lista = true; contar('1'); vista.classList.add('completa'); molde.inert = bandeja.inert = true; JUEGO.audio.sonar('bien');
        decir('¡La llave está entera! Las partes juntas forman 1.', 'bien'); boton.textContent = 'Abrir el cofre'; boton.focus();
      } else { JUEGO.audio.sonar('error'); decir(s.n > s.d ? 'Se pasa: hay más de 1 entera. Quita o cambia una pieza.' : 'Todavía queda un hueco: falta para llegar a 1 entera.', 'mal'); }
    }
    contar();
    const cerrar = JUEGO.ui.ventana('Arma la ' + llave.nombre.toLowerCase(), el('div', { class: 'cerradura' }, vista, cuenta, bandeja, el('div', { class: 'pie' }, mensaje, boton)), { clase: 'grande' });
  }
  return { abrir };
})();
