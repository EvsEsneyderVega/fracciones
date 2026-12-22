/* MAPA: viajar en barco entre islas. La lista de islas está en datos/mapa.js */
JUEGO.escenas.mapa = (() => {
  const { el } = JUEGO, D = JUEGO.dibujo, C = JUEGO.color, M = JUEGO.datos.mapa;
  let cerrar, elegida, viaje;

  const existe = i => !!JUEGO.datos.islas[M[i].id];
  const completa = i => existe(i) && JUEGO.islaCompleta(M[i].id);
  const abierta = i => existe(i) && (i === 0 || completa(i - 1) || !!JUEGO.partida.islas[M[i].id]);
  const actual = () => Math.max(0, M.findIndex(m => m.id === JUEGO.partida.isla));

  /* Lugar de cada isla, de 0 a 1. El camino va en zigzag. */
  function lugar(i) {
    if (JUEGO.vertical) { const f = i >> 1, c = f % 2 ? 1 - i % 2 : i % 2; return [.27 + c * .46, .15 + f * .155 + (c ? .03 : 0)]; }
    const f = i >> 2, c = f ? 3 - i % 4 : i % 4; return [.14 + c * .24, .2 + f * .3 + (c % 2 ? .05 : 0)];
  }
  const punto = i => { const [x, y] = lugar(i); return [x * JUEGO.ANCHO, y * JUEGO.ALTO]; };

  function pintar() {
    cerrar?.();
    const m = M[elegida], aqui = elegida === actual(), puede = abierta(elegida);
    const estado = !existe(elegida) ? 'Esta isla sigue entre nubes. ¡Muy pronto!' : !puede ? 'Primero consigue el fragmento de la isla anterior.' : completa(elegida) ? 'Ya recuperaste su fragmento.' : aqui ? 'Estás aquí. Su fragmento te espera.' : 'Lista para explorar.';
    cerrar = JUEGO.ui.abrir(el('section', { class: 'mapa' },
      el('div', { class: 'mapa-islas' }, M.map((q, i) => { const [x, y] = lugar(i); return el('button', { type: 'button', class: i === elegida ? 'elegida' : '', style: `left:${x * 100}%;top:${y * 100}%`, 'aria-label': `${i + 1}. ${q.nombre}`, onclick: () => { elegida = i; JUEGO.audio.sonar('boton'); pintar(); } }, el('span', {}, String(i + 1))); })),
      el('div', { class: 'mapa-panel' }, el('div', {}, el('h2', {}, m.nombre), el('p', {}, m.tema + '. ' + estado)),
        el('div', { class: 'fila' }, el('button', { class: 'boton suave', type: 'button', onclick: volver }, 'Volver'),
          el('button', { class: 'boton', type: 'button', 'data-foco': true, disabled: !puede, onclick: zarpar }, aqui ? 'Desembarcar' : 'Navegar')))), { alEscape: volver });
    if (JUEGO.audio.ajustes.voz) JUEGO.audio.decir(m.nombre + '. ' + estado);
  }
  function volver() { JUEGO.ir('isla'); }
  function zarpar() { if (elegida === actual()) return volver(); viaje = { de: actual(), a: elegida, t: 0 }; cerrar(); cerrar = null; JUEGO.audio.sonar('salto'); }

  return {
    vistaAlta: true,
    entrar() { elegida = actual(); viaje = null; JUEGO.audio.musica('titulo'); pintar(); },
    salir() { cerrar?.(); cerrar = null; JUEGO.audio.callar(); },
    actualizar(dt) {
      if (!viaje) return; viaje.t += dt / 1.8;
      if (viaje.t >= 1) { JUEGO.partida.isla = M[viaje.a].id; JUEGO.guardado.guardar(false); JUEGO.ir('isla'); }
    },
    dibujar(c) {
      const t = JUEGO.tiempo, W = JUEGO.ANCHO, H = JUEGO.ALTO, r = Math.min(W / (JUEGO.vertical ? 6 : 11), H * .13);
      c.fillStyle = C.agua; c.fillRect(0, 0, W, H); c.strokeStyle = C.agua2; c.lineWidth = 1.6; c.lineCap = 'round';
      for (let i = 0; i < 70; i++) { const x = D.azar(i, 1) * W + Math.sin(t + i) * 4, y = D.azar(i, 2) * H; c.beginPath(); c.arc(x, y, 6, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
      c.setLineDash([3, 9]); c.strokeStyle = C.espuma; c.lineWidth = 2.4; c.beginPath(); M.forEach((_, i) => { const p = punto(i); i ? c.lineTo(...p) : c.moveTo(...p); }); c.stroke(); c.setLineDash([]);
      M.forEach((m, i) => {
        const [x, y] = punto(i), ver = existe(i);
        D.elipse(c, x, y + r * .12, r, r * .5, C.arena, C.linea, 1.8); D.elipse(c, x, y - r * .02, r * .74, r * .34, m.color, C.linea, 1.6);
        if (completa(i)) { c.beginPath(); c.arc(x, y - r * .62, r * .3, 0, D.TAU); D.forma(c, '#7ed36b'); c.beginPath(); c.moveTo(x - r * .14, y - r * .62); c.lineTo(x - r * .03, y - r * .5); c.lineTo(x + r * .15, y - r * .76); c.strokeStyle = '#fff'; c.lineWidth = r * .09; c.stroke(); }
        else if (ver) D.poli(c, [[x, y - r * .3], [x - r * .2, y - r * .95], [x + r * .2, y - r * .95]], C.joya[i], C.linea, 1.8);
        else for (let k = 0; k < 4; k++) D.elipse(c, x + (k - 1.5) * r * .5 + Math.sin(t * .8 + k + i) * 2, y - r * (.12 + (k % 2) * .22), r * .42, r * .28, 'rgba(255,250,240,.86)', null);
      });
      const v = viaje, a = punto(v ? v.de : actual()), b = v ? punto(v.a) : a, k = v ? Math.min(1, v.t) : 0, e = k * k * (3 - 2 * k), s = r / 46;
      c.save(); c.translate(a[0] + (b[0] - a[0]) * e + r * .72 * (1 - Math.sin(e * Math.PI) * .6), a[1] + (b[1] - a[1]) * e + r * .62); c.scale(s, s); D.cosas.barco(c, 0, 0, t); D.persona(c, 14, -10, JUEGO.partida.heroe, 'der', 0, .9); c.restore();
    }
  };
})();
