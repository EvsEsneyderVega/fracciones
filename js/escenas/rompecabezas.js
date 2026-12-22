/* ROMPECABEZAS de sumas y restas. Son tipos de reto: se usan en los altares y en el taller.

   armar      { tipo, objetivo: '3/4', piezas: ['1/4', '2/4', '2/4'] }
              Juntar piezas hasta cubrir justo el objetivo.
   quitar     { tipo, piezas: ['2/6', '1/6', '2/6'], dejar: '2/6' }
              Empieza lleno: hay que quitar piezas hasta que quede "dejar".
   completar  { tipo, operacion: ['1/4', '+', '?', '=', '3/4'], fichas: ['1/4', '2/4', '3/4'] }
              Poner fichas en los espacios "?" para que la operación sea verdadera.
   mosaico    { tipo, ancho: 4, alto: 2, piezas: [['XX', 'X.'], ...] }
              Encajar figuras hasta llenar la tabla. Cada X es una parte del total. */
(() => {
  const { el } = JUEGO, F = JUEGO.frac;
  const enTexto = f => `{${f}}`;

  /* Barra que mide 1 entero, partida en partes iguales */
  function regla(d, ...dentro) {
    return el('div', { class: 'regla' }, el('div', { class: 'regla-partes', 'aria-hidden': 'true' }, Array.from({ length: d }, () => el('span'))), ...dentro);
  }

  Object.assign(JUEGO.retos.tipos, {
    armar(r, responder) {
      const meta = F.leer(r.objetivo), cuenta = el('p', { class: 'cuenta', 'aria-live': 'polite' });
      const t = JUEGO.tableroPiezas({ piezas: r.piezas, zona: () => barra, maximo: 1, alCambiar: contar, alLleno: () => JUEGO.ui.aviso('No cabe más: la barra mide 1 entero.') });
      const barra = regla(meta.d, el('div', { class: 'meta', style: `--v:${F.valor(meta)}` }, el('span', {}, JUEGO.fraccionHTML(r.objetivo))), t.molde);
      function contar(resultado = '?') { const v = t.enMolde(); cuenta.replaceChildren(...(v.length ? JUEGO.operacionHTML(v.flatMap((f, i) => i ? ['+', f] : [f]).concat('=', resultado)) : ['Pon piezas en la barra.'])); }
      contar();
      return el('div', { class: 'rompe' }, barra, cuenta, t.bandeja, boton('Listo', () => {
        const v = t.enMolde(), s = t.suma(), falta = F.valor(s) - F.valor(meta);
        if (!v.length) return responder(false, null, 'Primero pon piezas en la barra.');
        const suma = v.map(enTexto).join(' + ') + ` = ${enTexto(s.n * meta.d / s.d + '/' + meta.d)}`;
        if (Math.abs(falta) < 1e-9) { t.bloquear(); contar(r.objetivo); return responder(true, null, `¡Muy bien! ${suma}`); }
        responder(false, null, `${suma}. ${falta > 0 ? 'Te pasaste' : 'Todavía falta'} para ${enTexto(r.objetivo)}.`);
      }));
    },

    quitar(r, responder) {
      const total = r.piezas.reduce((s, f) => F.sumar(s, F.leer(f)), { n: 0, d: 1 }), quedan = F.leer(r.dejar), d = quedan.d;
      const inicio = total.n * d / total.d + '/' + d, cuenta = el('p', { class: 'cuenta', 'aria-live': 'polite' });
      const t = JUEGO.tableroPiezas({ piezas: r.piezas, puestas: true, zona: () => barra, alCambiar: contar });
      const barra = regla(d, t.molde);
      function contar(resultado = '?') { cuenta.replaceChildren(...JUEGO.operacionHTML([inicio, ...t.enBandeja().flatMap(f => ['−', f]), '=', resultado])); }
      contar();
      return el('div', { class: 'rompe quitar' }, barra, cuenta, el('p', { class: 'rotulo' }, 'Piezas que quitaste:'), t.bandeja, boton('Listo', () => {
        const fuera = t.enBandeja(), s = t.suma(), n = s.n * d / s.d, resta = [enTexto(inicio), ...fuera.map(enTexto)].join(' − ') + ` = ${enTexto(n + '/' + d)}`;
        if (!fuera.length) return responder(false, null, 'Toca o arrastra las piezas que quieras quitar.');
        if (n === quedan.n) { t.bloquear(); contar(r.dejar); return responder(true, null, `¡Muy bien! ${resta}`); }
        responder(false, null, `${resta}. ${n > quedan.n ? 'Falta quitar más' : 'Quitaste demasiado'}: deben quedar ${enTexto(r.dejar)}.`);
      }));
    },

    completar(r, responder) {
      const huecos = [], bandeja = el('div', { class: 'bandeja fichas' }), valores = new Map();
      const cara = f => { const q = F.leer(f); return [JUEGO.fraccionHTML(f), JUEGO.figura({ forma: 'barra', partes: q.d, pintadas: q.n })]; };
      const fila = el('div', { class: 'ecuacion' }, r.operacion.map(p => {
        if (p === '?') { const h = el('div', { class: 'casilla-hueco' }); huecos.push(h); return h; }
        return /\//.test(p) ? el('div', { class: 'ficha fija' }, cara(p)) : el('span', { class: 'signo' }, p);
      }));
      function poner(n, h) { if (h.firstChild) bandeja.append(h.firstChild); h.append(n); JUEGO.audio.sonar('encajar'); }
      function guardarFicha(n) { bandeja.append(n); JUEGO.audio.sonar('encajar'); }
      r.fichas.forEach(f => {
        const n = el('button', { class: 'ficha', type: 'button' }, cara(f)); valores.set(n, f); bandeja.append(n);
        JUEGO.arrastrar(n, {
          alSoltar(x, y) { const h = huecos.find(h => JUEGO.estaDentro(x, y, h, 14)); if (h && h !== n.parentNode) poner(n, h); else if (!h && n.parentNode !== bandeja) guardarFicha(n); },
          alTocar() { if (n.parentNode !== bandeja) return guardarFicha(n); const h = huecos.find(h => !h.firstChild); if (h) poner(n, h); else JUEGO.ui.aviso('Toca una ficha puesta para devolverla.'); }
        });
      });
      return el('div', { class: 'rompe' }, fila, bandeja, boton('Listo', () => {
        if (huecos.some(h => !h.firstChild)) return responder(false, null, 'Todavía hay espacios vacíos.');
        let i = 0; const p = r.operacion.map(x => x === '?' ? valores.get(huecos[i++].firstChild) : x), igual = p.indexOf('=');
        const calcular = l => l.reduce((s, x, k) => k % 2 ? s : k === 0 ? F.leer(x) : l[k - 1] === '−' ? F.restar(s, F.leer(x)) : F.sumar(s, F.leer(x)), null);
        const izq = calcular(p.slice(0, igual)), der = calcular(p.slice(igual + 1)), escrito = p.slice(0, igual).map(x => /\//.test(x) ? enTexto(x) : x).join(' ');
        if (izq.n < 0) return responder(false, null, `${escrito} no se puede: quieres quitar más de lo que tienes.`);
        const bien = Math.abs(F.valor(izq) - F.valor(der)) < 1e-9, cuentaReal = `${escrito} = {${izq.n}/${izq.d}}`;
        responder(bien, null, bien ? `¡Muy bien! ${cuentaReal}` : `${cuentaReal}, y necesitas ${p.slice(igual + 1).map(enTexto).join(' ')}.`);
      }));
    },

    mosaico(r, responder) {
      const { ancho: W, alto: H } = r, total = W * H, ocupada = Array(total).fill(null), cuenta = el('p', { class: 'cuenta', 'aria-live': 'polite' });
      const bandeja = el('div', { class: 'bandeja' }); let elegida = null, listo = false;
      const casillas = Array.from({ length: total }, (_, i) => el('button', { type: 'button', class: 'celda', 'aria-label': `Fila ${(i / W | 0) + 1}, columna ${i % W + 1}`, onclick: () => tocarCasilla(i) }));
      const tabla = el('div', { class: 'tabla', style: `--w:${W};--h:${H}` }, casillas);

      const piezas = r.piezas.map((filas, k) => {
        const celdas = filas.flatMap((f, y) => [...f].flatMap((x, c) => x === 'X' ? [[c, y]] : [])), w = Math.max(...filas.map(f => f.length));
        const nodo = el('div', { class: 'figura-pieza', role: 'button', tabindex: 0, 'aria-label': `Pieza de ${F.enPalabras({ n: celdas.length, d: total })}`, style: `--w:${w};--h:${filas.length};--tinte:${JUEGO.color.joya[k % 8]}` },
          celdas.map(([x, y], i) => el('span', { style: `--x:${x};--y:${y}` }, i === 0 ? JUEGO.fraccionHTML(`${celdas.length}/${total}`) : null)));
        const p = { nodo, celdas, n: celdas.length, puesta: false };
        JUEGO.arrastrar(nodo, {
          activo: () => !listo,
          alSoltar(x, y, caja) {
            const b = casillas[0].getBoundingClientRect(), c = Math.round((caja.left - b.left) / b.width), f = Math.round((caja.top - b.top) / b.height);
            if (JUEGO.estaDentro(x, y, tabla, 30)) colocar(p, c, f); else if (p.puesta) devolver(p);
          },
          alTocar() { if (p.puesta) return devolver(p); elegir(elegida === p ? null : p); }
        });
        bandeja.append(nodo); return p;
      });
      function elegir(p) { elegida = p; piezas.forEach(q => q.nodo.classList.toggle('elegida', q === p)); tabla.classList.toggle('esperando', !!p); if (p) JUEGO.audio.sonar('boton'); }
      const quitarDe = p => ocupada.forEach((q, i) => { if (q === p) ocupada[i] = null; });
      function colocar(p, c, f) {
        const donde = p.celdas.map(([x, y]) => [x + c, y + f]);
        if (!donde.every(([x, y]) => x >= 0 && x < W && y >= 0 && y < H && (!ocupada[y * W + x] || ocupada[y * W + x] === p))) return JUEGO.audio.sonar('error');
        quitarDe(p); donde.forEach(([x, y]) => { ocupada[y * W + x] = p; }); p.puesta = true;
        p.nodo.style.setProperty('--px', c); p.nodo.style.setProperty('--py', f); p.nodo.classList.add('puesta'); tabla.append(p.nodo);
        elegir(null); JUEGO.audio.sonar('encajar'); contar();
      }
      function devolver(p) { quitarDe(p); p.puesta = false; p.nodo.classList.remove('puesta'); bandeja.append(p.nodo); JUEGO.audio.sonar('encajar'); contar(); }
      // Al tocar una casilla, la pieza elegida se pone con su primera parte ahí; si no cabe, se prueba con las otras
      function tocarCasilla(i) {
        if (!elegida) return; const x = i % W, y = i / W | 0;
        const c = elegida.celdas.find(([a, b]) => elegida.celdas.every(([m, n]) => { const X = m - a + x, Y = n - b + y; return X >= 0 && X < W && Y >= 0 && Y < H && !ocupada[Y * W + X]; }));
        if (c) colocar(elegida, x - c[0], y - c[1]); else JUEGO.audio.sonar('error');
      }
      function contar() {
        const v = piezas.filter(p => p.puesta), s = v.reduce((a, p) => a + p.n, 0), partes = v.flatMap((p, i) => [...(i ? ['+'] : []), `${p.n}/${total}`]);
        cuenta.replaceChildren(...(v.length ? JUEGO.operacionHTML([...partes, '=', `${s}/${total}`, ...(s === total ? ['=', '1'] : [])]) : ['Llena la tabla con las piezas.']));
        if (s === total) { listo = true; responder(true, null, `¡Encajó todo! ${v.map(p => `{${p.n}/${total}}`).join(' + ')} = {${total}/${total}}, que es 1 entero.`); }
      }
      contar();
      return el('div', { class: 'rompe mosaico' }, el('div', { class: 'mosaico-mesa' }, tabla, bandeja), cuenta);
    }
  });

  /* js/escenas/retos.js lo mueve a la fila de abajo, junto a "Escuchar" */
  function boton(texto, f) { return el('button', { class: 'boton listo', type: 'button', onclick: f }, texto); }
})();
