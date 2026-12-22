/* LECTURA: retos para leer y representar fracciones. Se explican en datos/retos_isla2.js */
(() => {
  const { el } = JUEGO, F = JUEGO.frac;
  const COLORES = { rojo: '#ff5d73', azul: '#4c8ff0', amarillo: '#ffc845', verde: '#5cbf6a' };
  const cuantas = f => Array.isArray(f.pintadas) ? f.pintadas.length : f.pintadas;
  const boton = (texto, f) => el('button', { class: 'boton listo', type: 'button', onclick: f }, texto);

  /* Dos filas de cartas: se toca una de cada fila. pares: [{ clave, izquierda, derecha, nombre, error, alUnir }] */
  JUEGO.retos.emparejar = function (pares, responder, felicitacion) {
    let elegida = null, hechas = 0;
    const orden = pares.map((_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const carta = (i, lado, contenido, nombre) => { const b = el('button', { class: 'opcion carta', type: 'button', 'aria-label': nombre, onclick: () => tocar({ i, lado, b }) }, contenido); return b; };
    function tocar(c) {
      if (elegida?.b === c.b) { c.b.classList.remove('elegida'); elegida = null; return; }
      if (!elegida || elegida.lado === c.lado) { elegida?.b.classList.remove('elegida'); elegida = c; c.b.classList.add('elegida'); return JUEGO.audio.sonar('boton'); }
      const otra = elegida, izq = c.lado === 'izq' ? c : otra; elegida = null; otra.b.classList.remove('elegida');
      if (pares[c.i].clave !== pares[otra.i].clave) return responder(false, null, pares[izq.i].error);
      for (const x of [c, otra]) { x.b.classList.add('bien'); x.b.disabled = true; } pares[izq.i].alUnir?.(izq.b); JUEGO.audio.sonar('encajar');
      if (++hechas === pares.length) responder(true, null, felicitacion);
    }
    return el('div', { class: 'rompe parejas' },
      el('div', { class: 'opciones-reto' }, pares.map((p, i) => carta(i, 'izq', p.izquierda, 'Figura ' + (i + 1)))),
      el('div', { class: 'opciones-reto' }, orden.map(i => carta(i, 'der', pares[i].derecha, pares[i].nombre))));
  };

  Object.assign(JUEGO.retos.tipos, {
    /* Elegir el número de arriba y el de abajo */
    escribir(r, responder) {
      const d = r.figura.partes, n = r.contar === 'blancas' ? d - cuantas(r.figura) : cuantas(r.figura), palabra = r.contar === 'blancas' ? 'sin pintar' : 'pintadas';
      const valor = { arriba: 0, abajo: 1 }, tocado = { arriba: false, abajo: false };
      const numero = (cual, min, nombre) => {
        const cifra = el('output', { 'aria-label': nombre }, '?');
        const cambiar = k => { valor[cual] = tocado[cual] ? JUEGO.limitar(valor[cual] + k, min, 12) : 1; tocado[cual] = true; cifra.textContent = valor[cual]; JUEGO.audio.sonar('boton'); };
        return el('div', { class: 'contador' }, el('button', { type: 'button', 'aria-label': `Restar 1: ${nombre}`, onclick: () => cambiar(-1) }, '−'), cifra, el('button', { type: 'button', 'aria-label': `Sumar 1: ${nombre}`, onclick: () => cambiar(1) }, '+'));
      };
      return el('div', { class: 'rompe lectura' }, el('div', { class: 'lectura-mesa' }, el('div', { class: 'figura-leer' }, JUEGO.figura(r.figura)),
        el('div', { class: 'fraccion-grande' }, numero('arriba', 0, 'número de arriba'), el('div', { class: 'raya' }), numero('abajo', 1, 'número de abajo'))), boton('Listo', () => {
        const a = valor.arriba, b = valor.abajo;
        if (!tocado.arriba || !tocado.abajo) return responder(false, null, 'Elige los dos números con los botones + y −.');
        if (a === n && b === d) return responder(true, null, `¡Muy bien! Hay ${n} ${n === 1 ? palabra.replace('pintadas', 'pintada') : palabra} de ${d} partes iguales: {${n}/${d}}.`);
        if (a === d && b === n) return responder(false, null, 'Los números están al revés. Abajo va el total de partes.');
        responder(false, null, b !== d ? 'Revisa el número de abajo: cuenta TODAS las partes iguales.' : `Revisa el número de arriba: cuenta solo las partes ${palabra}.`);
      }));
    },

    /* Tocar una figura y luego su fracción (o al revés) */
    parejas(r, responder) {
      const clave = f => `${cuantas(f)}/${f.partes}`;
      return JUEGO.retos.emparejar(r.figuras.map(f => ({
        clave: clave(f), izquierda: JUEGO.figura(f), derecha: JUEGO.fraccionHTML(clave(f)), nombre: F.enPalabras(F.leer(clave(f))),
        error: `No son pareja: esa figura tiene ${cuantas(f)} ${cuantas(f) === 1 ? 'parte pintada' : 'partes pintadas'} de ${f.partes}.`
      })), responder, '¡Muy bien! Encontraste todas las parejas.');
    },

    /* Pintar partes con uno o varios colores */
    colorear(r, responder) {
      let color = r.pedidos[0].color; const pintura = Array(r.partes).fill(null);
      const figura = JUEGO.figura({ forma: r.forma, partes: r.partes, columnas: r.columnas }); figura.setAttribute('aria-hidden', 'false');
      const partes = [...figura.children];
      partes.forEach((p, i) => {
        p.setAttribute('tabindex', '0'); p.setAttribute('role', 'button');
        const nombrar = () => p.setAttribute('aria-label', `Parte ${i + 1}: ${pintura[i] || 'sin pintar'}`);
        const f = () => { pintura[i] = pintura[i] === color ? null : color; p.style.fill = pintura[i] ? COLORES[pintura[i]] : ''; JUEGO.audio.sonar('encajar'); nombrar(); };
        nombrar(); p.addEventListener('click', f); p.addEventListener('keydown', e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); if (!e.repeat) f(); } });
      });
      const tarros = r.pedidos.map(q => el('button', { class: 'tarro', type: 'button', 'aria-pressed': String(q.color === color), onclick: e => { color = q.color; tarros.forEach(t => t.setAttribute('aria-pressed', String(t === e.currentTarget))); JUEGO.audio.sonar('boton'); } },
        el('span', { class: 'gota-color', style: `background:${COLORES[q.color]}` }), q.color, JUEGO.fraccionHTML(q.fraccion)));
      return el('div', { class: 'rompe lectura' }, el('div', { class: 'lectura-mesa' }, el('div', { class: 'figura-leer tocable' }, figura), el('div', { class: 'tarros' }, tarros)), boton('Listo', () => {
        for (const q of r.pedidos) {
          const quiero = F.leer(q.fraccion), n = pintura.filter(p => p === q.color).length;
          if (n !== quiero.n) return responder(false, null, n ? `De ${q.color} pintaste {${n}/${quiero.d}}, y deben ser {${q.fraccion}}.` : `Todavía no pintas nada de ${q.color}. Deben ser {${q.fraccion}}.`);
        }
        responder(true, null, `¡Muy bien! ${r.pedidos.map(q => `{${q.fraccion}} de ${q.color}`).join(', ')}.`);
      }));
    }
  });
})();
