/* COMPARAR: balanza, ordenar y recta. Se explican en datos/retos_isla4.js */
(() => {
  const { el } = JUEGO, F = JUEGO.frac, v = f => F.valor(F.leer(f));
  const boton = (texto, f) => el('button', { class: 'boton listo', type: 'button', onclick: f }, texto);
  const barra = f => { const q = F.leer(f); return JUEGO.figura({ forma: 'barra', partes: q.d, pintadas: q.n }); };

  /* Explica con palabras por qué una fracción es mayor que otra */
  JUEGO.explicarMayor = function (a, b) {
    if (Math.abs(v(a) - v(b)) < 1e-9) return F.leer(a).n === F.leer(a).d ? `{${a}} y {${b}} valen lo mismo: las dos son 1 entero.` : `{${a}} y {${b}} valen lo mismo.`;
    const [M, m] = v(a) > v(b) ? [a, b] : [b, a], x = F.leer(M), y = F.leer(m);
    if (x.d === y.d) return `{${M}} es mayor que {${m}}: las partes miden igual y tiene más.`;
    if (x.n === y.n) return `{${M}} es mayor que {${m}}: ${x.n === 1 ? 'su parte es más grande' : 'sus partes son más grandes'}, porque el entero se partió en menos.`;
    return `{${M}} es mayor que {${m}}.`;
  };

  Object.assign(JUEGO.retos.tipos, {
    comparar(r, responder) {
      const plato = f => el('div', { class: 'plato' }, r.figuras && barra(f), JUEGO.fraccionHTML(f));
      const brazo = el('div', { class: 'brazo' }, plato(r.a), plato(r.b)), bien = Math.sign(v(r.a) - v(r.b)) * (Math.abs(v(r.a) - v(r.b)) > 1e-9 ? 1 : 0);
      const signo = (s, texto, valor) => el('button', { class: 'opcion signo-boton', type: 'button', onclick: e => {
        if (valor === bien) { balanza.dataset.lado = bien > 0 ? 'izq' : bien < 0 ? 'der' : 'igual'; return responder(true, e.currentTarget, '¡Muy bien! ' + JUEGO.explicarMayor(r.a, r.b)); }
        const x = F.leer(r.a), y = F.leer(r.b);
        responder(false, e.currentTarget, bien === 0 ? 'Mira si a alguna le faltan partes para ser 1.' : x.d === y.d ? 'Las partes miden lo mismo. Fíjate cuál tiene más partes.' : 'Tienen la misma cantidad de partes. Fíjate cuáles partes son más grandes.');
      } }, el('span', { class: 'signo' }, s), el('small', {}, texto));
      const balanza = el('div', { class: 'balanza' }, brazo, el('div', { class: 'poste', 'aria-hidden': 'true' }));
      return el('div', { class: 'rompe comparar' }, balanza, el('div', { class: 'opciones-reto signos' }, signo('<', 'es menor que', -1), signo('=', 'es igual a', 0), signo('>', 'es mayor que', 1)));
    },

    ordenar(r, responder) {
      const bandeja = el('div', { class: 'bandeja fichas' }), valores = new Map(), huecos = r.fracciones.map(() => el('div', { class: 'casilla-hueco' }));
      const poner = (n, h) => { if (h.firstChild) bandeja.append(h.firstChild); h.append(n); n.classList.remove('mal'); JUEGO.audio.sonar('encajar'); };
      const guardar = n => { bandeja.append(n); n.classList.remove('mal'); JUEGO.audio.sonar('encajar'); };
      r.fracciones.forEach(f => {
        const n = el('button', { class: 'ficha', type: 'button' }, JUEGO.fraccionHTML(f), r.figuras && barra(f)); valores.set(n, f); bandeja.append(n);
        JUEGO.arrastrar(n, {
          alSoltar(x, y) { const h = huecos.find(h => JUEGO.estaDentro(x, y, h, 14)); if (h && h !== n.parentNode) poner(n, h); else if (!h && n.parentNode !== bandeja) guardar(n); },
          alTocar() { if (n.parentNode !== bandeja) return guardar(n); const h = huecos.find(h => !h.firstChild); if (h) poner(n, h); }
        });
      });
      return el('div', { class: 'rompe ordenar' }, el('div', { class: 'ecuacion' }, huecos), el('div', { class: 'de-menor' }, el('span', {}, 'Menor'), el('span', { class: 'flecha', 'aria-hidden': 'true' }), el('span', {}, 'Mayor')), bandeja, boton('Listo', () => {
        if (huecos.some(h => !h.firstChild)) return responder(false, null, 'Todavía hay espacios vacíos.');
        const l = huecos.map(h => valores.get(h.firstChild)), i = l.findIndex((f, k) => k && v(f) < v(l[k - 1]));
        if (i < 0) return responder(true, null, `¡Muy bien! De menor a mayor: ${l.map(f => `{${f}}`).join(', ')}.`);
        responder(false, null, 'Revisa: ' + JUEGO.explicarMayor(l[i - 1], l[i])); [i - 1, i].forEach(k => huecos[k].firstChild.classList.add('mal'));
      }));
    },

    recta(r, responder) {
      const d = r.partes, puestas = {}, colores = ['#ff8f5a', '#4cc9d8', '#c26be8', '#7ed36b']; let actual = r.fracciones[0];
      const marcas = Array.from({ length: d + 1 }, (_, i) => el('button', { type: 'button', class: 'marca-recta', style: `left:${i / d * 100}%`, 'aria-label': `Marca ${i} de ${d}`, onclick: () => poner(i) }, el('span', { class: 'raya-recta' }), el('span', { class: 'bandera' })));
      const linea = el('div', { class: 'recta' }, marcas, el('span', { class: 'extremo' }, '0'), el('span', { class: 'extremo uno' }, '1'));
      const cartas = r.fracciones.map((f, i) => el('button', { class: 'tarro', type: 'button', style: `--tinte:${colores[i]}`, onclick: () => { actual = f; pintar(); JUEGO.audio.sonar('boton'); } }, el('span', { class: 'gota-color', style: `background:${colores[i]}` }), JUEGO.fraccionHTML(f)));
      function poner(i) { for (const f in puestas) if (puestas[f] === i) delete puestas[f]; puestas[actual] = i; JUEGO.audio.sonar('encajar'); actual = r.fracciones.find(f => !(f in puestas)) || actual; pintar(); }
      function pintar() {
        cartas.forEach((c, i) => c.setAttribute('aria-pressed', String(r.fracciones[i] === actual)));
        marcas.forEach((m, i) => { const f = r.fracciones.find(f => puestas[f] === i), b = m.querySelector('.bandera'); m.classList.toggle('con', !!f); b.replaceChildren(...(f ? [JUEGO.fraccionHTML(f)] : [])); b.style.background = f ? colores[r.fracciones.indexOf(f)] : ''; });
      }
      pintar();
      return el('div', { class: 'rompe' }, linea, el('div', { class: 'tarros en-fila' }, cartas), boton('Listo', () => {
        if (r.fracciones.some(f => !(f in puestas))) return responder(false, null, 'Elige una fracción y toca su lugar en la recta.');
        const mala = r.fracciones.find(f => puestas[f] !== F.leer(f).n);
        if (mala) { const n = F.leer(mala).n; return responder(false, null, `Revisa {${mala}}: desde 0, ${n === 1 ? 'es 1 salto' : `son ${n} saltos`} de {1/${d}}.`); }
        const orden = [...r.fracciones].sort((a, b) => v(b) - v(a)); responder(true, null, `¡Muy bien! La mayor es {${orden[0]}}: está más cerca de 1.`.replace('está más cerca de 1', v(orden[0]) === 1 ? 'llega hasta 1' : 'está más a la derecha'));
      }));
    }
  });
})();
