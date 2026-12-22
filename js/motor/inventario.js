/* INVENTARIO: la mochila, las recompensas y el uso de objetos. */
JUEGO.inventario = (() => {
  const { el } = JUEGO, F = JUEGO.frac;

  const tiene = (id, n = 1) => (JUEGO.partida.inventario[id] || 0) >= n;

  /* recompensa: { pieza } | { objeto, cantidad } | { fragmento } | { corazon } | { chispa }. Devuelve el texto para mostrar. */
  function dar(r) {
    const p = JUEGO.partida;
    if (r.pieza) {
      if (!p.piezas.includes(r.pieza)) p.piezas.push(r.pieza);
      const llave = llaveDe(r.pieza);
      return `Conseguiste una pieza de la ${llave.nombre.toLowerCase()}: {${llave.piezas[r.pieza]}}`;
    }
    if (r.fragmento) {
      if (!p.fragmentos.includes(r.fragmento)) p.fragmentos.push(r.fragmento);
      return `¡Recuperaste un fragmento de la Joya Entera: {${JUEGO.datos.joya.fragmentos[r.fragmento - 1]}/${JUEGO.datos.joya.partes}}!`;
    }
    if (r.corazon) { p.corazones += r.corazon; p.vida = p.corazones; return '¡Ganaste un corazón más! Ahora tienes ' + p.corazones + '.'; }
    if (r.chispa) { p.chispas = (p.chispas || 0) + r.chispa; return '¡Ganaste una chispa más para disparar en los combates!'; }
    p.inventario[r.objeto] = (p.inventario[r.objeto] || 0) + (r.cantidad || 1);
    return `Conseguiste: ${JUEGO.datos.objetos[r.objeto].nombre}`;
  }
  const llaveDe = pieza => Object.values(JUEGO.datos.llaves).find(l => pieza in l.piezas);

  function icono(id, tam = 48) {
    const o = JUEGO.datos.objetos[id], L = JUEGO.color.linea;
    const formas = {
      rayo: `<path d="M27 4 10 27h11l-4 17 20-26H25z" fill="${o.color}"/>`,
      martillo: `<path d="m22 22 5-4 15 20-5 5z" fill="#b9773f"/><path d="M6 17 21 4l13 13-15 13z" fill="${o.color}"/>`,
      pincel: `<path d="M22 24 36 6c3-3 8 1 5 5L27 28z" fill="#b9773f"/><path d="M21 23c5 0 9 4 8 9-2 9-13 12-23 10 6-3 3-8 6-14 2-3 5-5 9-5z" fill="${o.color}"/>`,
      paleta: `<path d="M24 6C11 6 4 15 5 25c1 11 11 18 20 17 6-1 3-7 6-10 4-3 12 1 12-8C43 13 34 6 24 6z" fill="${o.color}"/><circle cx="16" cy="17" r="3.5" fill="#ff5d73"/><circle cx="28" cy="14" r="3.5" fill="#4c8ff0"/><circle cx="13" cy="28" r="3.5" fill="#ffc845"/>`,
      cristal: `<path d="M24 4 40 17 24 44 8 17z" fill="${o.color}"/><path d="M8 17h32M24 4l-7 13 7 27 7-27z" fill="none"/>`,
      farol: `<path d="M17 12c0-9 14-9 14 0" fill="none"/><path d="M12 12h24v5H12zM12 38h24v5H12z" fill="#75698c"/><path d="M15 17h18v21H15z" fill="#fff4d9"/><path d="M24 21c5 6 5 13 0 13s-5-7 0-13z" fill="${o.color}"/>`,
      botas: `<path d="M12 6h14v20l12 5c4 2 4 9 0 9H12z" fill="${o.color}"/><path d="M12 40h28M12 13h14" fill="none"/>`,
      pesa: `<circle cx="24" cy="11" r="5" fill="none"/><path d="M14 17h20l6 25H8z" fill="${o.color}"/>`,
      manzana: `<path d="M27 12C12 5 6 16 8 28c2 10 10 17 19 14z" fill="${o.color}"/><path d="M27 17c-5 2-6 17 0 20z" fill="#fff4d9"/><path d="M26 11c0-4 2-6 5-8" fill="none"/>`
    };
    const s = el('span', { class: 'icono', 'aria-hidden': 'true' });
    s.innerHTML = `<svg viewBox="0 0 48 48" width="${tam}" height="${tam}" stroke="${L}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${formas[o.icono] || '<circle cx="24" cy="24" r="16" fill="' + o.color + '"/>'}</svg>`;
    return s;
  }

  /* Barra que muestra cuánto de la llave tienes. Mide 1 llave entera. */
  function barraLlave(id) {
    const l = JUEGO.datos.llaves[id], p = JUEGO.partida, usada = usadaLlave(id);
    const barra = el('div', { class: 'barra-llave' });
    Object.entries(l.piezas).forEach(([k, f]) => {
      const mia = usada || p.piezas.includes(k);
      barra.append(el('span', { class: mia ? 'mia' : '', style: `flex:${F.valor(F.leer(f))};${mia ? 'background:' + l.color : ''}` }, mia ? JUEGO.fraccionHTML(f) : '?'));
    });
    return el('div', { class: 'llave-fila' }, el('span', {}, l.nombre + (usada ? ' (usada)' : '')), barra);
  }
  function usadaLlave(id) {
    const isla = JUEGO.datos.islas[JUEGO.partida.isla];
    return Object.entries(isla.entidades).some(([k, e]) => e.llave === id && JUEGO.hecho('cofre:' + k));
  }

  function lienzoJoya(tam) {
    const c = el('canvas', { width: tam * 2, height: tam * 2, class: 'joya', role: 'img', 'aria-label': 'La Joya con los fragmentos recuperados' });
    JUEGO.dibujo.joya(c.getContext('2d'), tam, tam, tam * .92, { tengo: JUEGO.partida.fragmentos });
    return c;
  }
  function cuentaJoya() {
    const j = JUEGO.datos.joya, n = JUEGO.partida.fragmentos.reduce((s, i) => s + j.fragmentos[i - 1], 0);
    return n ? `Tienes {${n}/${j.partes}} de la Joya` : 'Aún no tienes fragmentos';
  }

  function abrir() {
    const p = JUEGO.partida, detalle = el('div', { class: 'detalle', 'aria-live': 'polite' });
    const casillas = el('div', { class: 'casillas' });

    function elegir(id) {
      const o = JUEGO.datos.objetos[id];
      casillas.querySelectorAll('button').forEach(b => b.classList.toggle('elegida', b.dataset.id === id));
      const u = o.usar, n = p.inventario[id] || 0;
      const motivo = !u ? '' : p.vida >= p.corazones ? 'Tus corazones están llenos.' : n < u.necesita ? `Te falta ${u.necesita - n} para formar 1 entera.` : '';
      const escuchar = el('button', { class: 'boton suave', type: 'button', onclick: () => JUEGO.audio.decir(o.nombre + '. ' + o.descripcion) }, 'Escuchar');
      detalle.replaceChildren(el('h3', {}, o.nombre), el('p', {}, ...JUEGO.textoHTML(o.descripcion)), escuchar,
        ...(u ? [' ', el('button', { class: 'boton', type: 'button', disabled: !!motivo, onclick: () => usar(id) }, ...JUEGO.textoHTML(u.texto)), motivo && el('p', { class: 'nota' }, motivo)].filter(Boolean) : []));
    }
    function pintar(elegido) {
      const ids = Object.keys(p.inventario).filter(id => p.inventario[id] > 0 && JUEGO.datos.objetos[id]);
      casillas.replaceChildren(...ids.map(id => el('button', { type: 'button', 'data-id': id, 'aria-label': JUEGO.datos.objetos[id].nombre, onclick: () => { JUEGO.audio.sonar('boton'); elegir(id); } },
        icono(id), p.inventario[id] > 1 && el('span', { class: 'cantidad' }, '×' + p.inventario[id]))),
        ...Array(Math.max(0, 8 - ids.length)).fill(0).map(() => el('span', { class: 'vacia' })));
      elegir(ids.includes(elegido) ? elegido : ids[0]);
    }
    function usar(id) {
      const u = JUEGO.datos.objetos[id].usar;
      p.inventario[id] -= u.necesita; p.vida = Math.min(p.corazones, p.vida + u.cura);
      JUEGO.audio.sonar('bien'); JUEGO.ui.aviso(`Recuperaste ${u.cura} corazón`); JUEGO.guardado.guardar(false); pintar(id);
    }

    const llaves = Object.values(JUEGO.datos.islas[p.isla].entidades).filter(e => e.llave).map(e => barraLlave(e.llave));
    const cerrar = JUEGO.ui.ventana('Mochila', el('div', { class: 'mochila' },
      el('div', { class: 'mochila-joya' }, lienzoJoya(110), el('p', {}, ...JUEGO.textoHTML(cuentaJoya()))),
      el('div', { class: 'mochila-objetos' }, casillas, detalle),
      el('div', { class: 'mochila-llaves' }, el('h3', {}, 'Llaves rotas'), ...llaves)), { clase: 'grande' });
    pintar();
    const teclaI = e => {
      if (!casillas.isConnected) return removeEventListener('keydown', teclaI, true);
      if (e.code === 'KeyI' && !e.repeat) { e.preventDefault(); e.stopImmediatePropagation(); cerrar(); removeEventListener('keydown', teclaI, true); }
    };
    addEventListener('keydown', teclaI, true);
  }

  return { tiene, dar, icono, abrir, lienzoJoya, cuentaJoya };
})();
