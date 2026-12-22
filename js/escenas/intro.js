/* INTRO: escenas animadas. El orden y los textos están en datos/intro.js.
   Cada dibujo recibe el lienzo y los segundos desde que empezó. */
JUEGO.escenas.intro = (() => {
  const { el } = JUEGO, D = JUEGO.dibujo, C = JUEGO.color;
  let n = 0, t = 0, cerrar, sono;

  function cielo(c, a, b) { const g = c.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(-700, -1500, 2040, 3000); }
  function estrellas(c, t) { c.fillStyle = '#fff4d9'; for (let i = 0; i < 90; i++) { c.globalAlpha = .4 + .5 * Math.abs(Math.sin(t + i * 2)); c.fillRect(D.azar(i, 1) * 640, 190 - D.azar(i, 2) * (JUEGO.vertical ? 620 : 190), 1.8, 1.8); } c.globalAlpha = 1; }
  function mar(c, y, t, color = C.agua) {
    c.fillStyle = color; c.fillRect(-700, y, 2040, 1500); c.strokeStyle = 'rgba(201,240,234,.35)'; c.lineWidth = 2; c.lineCap = 'round';
    for (let i = 0; i < 34; i++) { const x = (D.azar(i, 5) * 700 + t * 8) % 700 - 30, b = y + 10 + D.azar(i, 6) * (350 - y); c.beginPath(); c.moveTo(x, b); c.lineTo(x + 12 + D.azar(i, 7) * 18, b); c.stroke(); }
  }
  function castillo(c, x, y, e, luz) {
    c.save(); c.translate(x, y); c.scale(e, e);
    const torre = (a, w, h, col) => {
      D.caja(c, a - w / 2, -h, w, h, 0, col, C.linea, 2); D.poli(c, [[a - w / 2 - 7, -h], [a + w / 2 + 7, -h], [a, -h - w * 1.1]], '#ff5d73', C.linea, 2);
      for (let k = 0; k < 2; k++) D.caja(c, a - 4, -h + 18 + k * 34, 8, 14, 4, luz ? '#ffe07a' : C.roca3, C.linea, 1.4);
    };
    torre(-86, 34, 104, '#cfc3dc'); torre(86, 34, 104, '#cfc3dc'); D.caja(c, -74, -74, 148, 74, 0, '#e4dbee', C.linea, 2);
    for (let i = 0; i < 7; i++) D.caja(c, -72 + i * 21.5, -84, 13, 12, 0, '#e4dbee', C.linea, 2);
    torre(-42, 32, 142, '#d9cfe4'); torre(42, 32, 142, '#d9cfe4'); D.caja(c, -25, -158, 50, 158, 0, '#f1eaf6', C.linea, 2);
    D.caja(c, -14, -34, 28, 34, [14, 14, 0, 0], C.tronco, C.linea, 2); c.restore();
  }
  function isla(c, x, y, a, i) { D.elipse(c, x, y, a, a * .26, C.arena, C.linea, 1.6); D.elipse(c, x, y - a * .1, a * .7, a * .2, [C.pasto, '#e6a15c', '#8fc9e8', '#c39bd8'][i % 4], C.linea, 1.4); }
  function resplandor(c, x, y, r, a = .6) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,240,190,${a})`); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }

  /* Qué parte de cada dibujo se ve en un celular vertical */
  const VERTICAL = {
    castillo: [320, 360], hechicero: [335, 500], ruptura: [310, 550], islas: [330, 580], viaje: [335, 560]
  };

  const cuadros = {
    portada(c, t) {
      cielo(c, '#2c2458', '#e07a7a'); estrellas(c, t); resplandor(c, 482, 128, 180, .5); mar(c, 292, t, '#2b5f86');
      D.elipse(c, 482, 308, 150, 26, '#5a8f52', C.linea, 2); castillo(c, 482, 304, .82, true); D.joya(c, 482, 116 + Math.sin(t * 1.4) * 5, 44);
    },
    castillo(c, t) {
      cielo(c, '#5a86c9', '#ffd9a8'); mar(c, 280, t); D.elipse(c, 320, 292, 230, 34, C.pasto, C.linea, 2);
      const z = 1 + t * .012; c.save(); c.translate(320, 200); c.scale(z, z); c.translate(-320, -200);
      castillo(c, 320, 290, 1, false); resplandor(c, 320, 76, 130 + Math.sin(t * 2) * 12); D.joya(c, 320, 76 + Math.sin(t * 1.6) * 4, 38); c.restore();
    },
    hechicero(c, t) {
      cielo(c, '#1d1638', '#57356b'); estrellas(c, t);
      if (Math.sin(t * 2.3) > .93) { c.fillStyle = 'rgba(200,255,90,.25)'; c.fillRect(-700, -1500, 2040, 3000); }
      castillo(c, 470, 330, .78, true); resplandor(c, 470, 150, 80); D.joya(c, 470, 150, 28);
      const e = Math.min(1, t / 1.6); D.hechicero(c, -60 + 230 * (1 - (1 - e) ** 3), 250, t, 1.7);
    },
    ruptura(c, t) {
      const g = Math.max(0, t - 1.1), tiembla = g > 0 && g < .6 ? Math.sin(t * 90) * 5 : 0;
      c.save(); c.translate(tiembla, 0); cielo(c, '#1d1638', '#6b2f63'); D.hechicero(c, 110, 280, t, 1.5);
      if (t > .5 && g < .5) { c.strokeStyle = '#c8ff5a'; c.lineWidth = 6; c.beginPath(); c.moveTo(176, 142); for (let i = 1; i < 8; i++) c.lineTo(176 + i * 30, 142 + (D.azar(i, Math.floor(t * 20)) - .5) * 34 + i * 2); c.stroke(); }
      resplandor(c, 420, 160, 150); D.joya(c, 420, 160, 74, { separar: Math.min(60, g * 70), giro: Math.min(.5, g * .5) });
      if (g > 0 && g < .25) { c.fillStyle = `rgba(255,255,255,${1 - g * 4})`; c.fillRect(-700, -1500, 2040, 3000); } c.restore();
      if (g > 0 && !sono) { sono = true; JUEGO.audio.sonar('romper'); }
    },
    islas(c, t) {
      cielo(c, '#2c2458', '#b75c7c'); estrellas(c, t); mar(c, 150, t, '#2b5f86');
      const p = [[90, 190], [205, 235], [330, 185], [455, 232], [570, 188], [120, 290], [320, 292], [520, 290]]; let acum = 0;
      p.forEach(([x, y], i) => isla(c, x, y, 40 + i % 3 * 6, i));
      p.forEach(([x, y], i) => {
        const e = JUEGO.limitar(t * .8 - i * .12, 0, 1), fx = 320 + (x - 320) * e, fy = 60 + (y - 74) * e - Math.sin(e * Math.PI) * 50 , m = JUEGO.datos.joya.fragmentos[i];
        const a = -Math.PI / 2 - m * .26; c.save(); c.translate(fx, fy); c.rotate((1 - e) * 5); D.poli(c, [[0, 13], [Math.cos(a) * 28, 13 + Math.sin(a) * 28], [Math.cos(Math.PI - a) * 28, 13 + Math.sin(a) * 28]], C.joya[i], C.linea, 1.8); c.restore(); acum += m;
      });
    },
    viaje(c, t) {
      cielo(c, '#ff9a76', '#ffe2a8'); D.elipse(c, 500, 190, 44, 44, '#fff4d9', null); mar(c, 200, t); isla(c, 500, 212, 96, 0);
      for (let i = 0; i < 4; i++) D.cosas.T(c, 462 + i * 24, 206 + (i % 2) * 5);
      const x = 90 + Math.min(200, t * 26), o = Math.sin(t * 1.6) * 3; c.save(); c.translate(x, 288 + o); c.scale(1.9, 1.9); D.cosas.barco(c, 0, 0, t); D.persona(c, 15, -12, JUEGO.partida?.heroe || 'alba', 'der'); c.restore();
    }
  };

  function mostrar() {
    const e = JUEGO.datos.intro[n]; t = 0; sono = false;
    cerrar?.();
    const ultimo = n === JUEGO.datos.intro.length - 1;
    cerrar = JUEGO.ui.abrir(el('section', { class: 'intro', onclick: e => { if (!e.target.closest('button')) siguiente(); } },
      el('button', { class: 'boton suave saltar', type: 'button', onclick: terminar }, 'Saltar intro'),
      el('div', { class: 'intro-texto' }, el('p', { 'aria-live': 'polite' }, ...JUEGO.textoHTML(e.texto)),
        el('div', { class: 'fila' }, el('button', { class: 'boton suave', type: 'button', onclick: () => JUEGO.audio.decir(e.texto) }, 'Escuchar'),
          el('button', { class: 'boton', type: 'button', 'data-foco': true, onclick: siguiente }, ultimo ? '¡A la aventura!' : 'Seguir')))), { alEscape: terminar });
    if (JUEGO.audio.ajustes.voz) JUEGO.audio.decir(e.texto);
  }
  function siguiente() { JUEGO.audio.sonar('paso'); if (++n < JUEGO.datos.intro.length) mostrar(); else terminar(); }
  function terminar() { JUEGO.ir('isla'); }

  let previo = 0;
  return {
    cuadros,
    entrar() { n = 0; cerrar = null; previo = JUEGO.tiempo; JUEGO.audio.musica('titulo'); mostrar(); },
    salir() { cerrar?.(); cerrar = null; JUEGO.audio.callar(); },
    // el tiempo avanza aquí porque el texto es una ventana y pausa "actualizar"
    dibujar(c) {
      t += JUEGO.tiempo - previo; previo = JUEGO.tiempo;
      const nombre = JUEGO.datos.intro[Math.min(n, JUEGO.datos.intro.length - 1)].dibujo, [centro, ancho] = VERTICAL[nombre] || [320, 640];
      JUEGO.encuadrar(c, { centro, ancho, suelo: 335, donde: .68 }, () => cuadros[nombre](c, t));
    }
  };
})();
