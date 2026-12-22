/* DIBUJO: colores, terreno, objetos y la Joya. Todo se pinta con código (sin imágenes).
   Las coordenadas usan una pantalla de 640 x 360. */
JUEGO.color = {
  linea: '#2b2140', agua: '#23808f', agua2: '#3a9fab', espuma: '#c9f0ea',
  arena: '#f2dca4', arena2: '#e3c684', pasto: '#79b851', pasto2: '#66a344',
  camino: '#e6c98d', camino2: '#d3b06f', hoja: '#2f7a4d', hoja2: '#46975c', tronco: '#8a5a3a',
  roca: '#75698c', roca2: '#94889f', roca3: '#574c70', piso: '#b3a8bd', piso2: '#a196ae', techo: '#d95d5d',
  joya: ['#ff5d73', '#ff8f5a', '#ffc845', '#7ed36b', '#33bfa6', '#4cc9f0', '#6f7cf0', '#c26be8']
};

/* Cada isla puede cambiar estos colores (ver "colores" en datos/isla2.js) */
JUEGO.colorBase = { ...JUEGO.color };
JUEGO.usarColores = propios => Object.assign(JUEGO.color, JUEGO.colorBase, propios);

JUEGO.dibujo = (() => {
  const C = JUEGO.color, TAU = Math.PI * 2;
  const azar = (x, y, s = 0) => { const v = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return v - Math.floor(v); };

  function forma(c, relleno, trazo = C.linea, grosor = 1.6) {
    if (relleno) { c.fillStyle = relleno; c.fill(); }
    if (trazo) { c.strokeStyle = trazo; c.lineWidth = grosor; c.lineJoin = 'round'; c.stroke(); }
  }
  const elipse = (c, x, y, a, b, r, t, g) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); forma(c, r, t, g); };
  const caja = (c, x, y, w, h, radio, r, t, g) => { c.beginPath(); c.roundRect(x, y, w, h, radio); forma(c, r, t, g); };
  const poli = (c, p, r, t, g) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); forma(c, r, t, g); };
  const sombra = (c, x, y, a) => elipse(c, x, y, a, a * .38, 'rgba(43,33,64,.25)', null);

  function texto(c, t, x, y, { tam = 12, color = '#fff', borde = C.linea, alinear = 'center', grueso = 3 } = {}) {
    c.font = `700 ${tam}px Andika, sans-serif`; c.textAlign = alinear; c.textBaseline = 'middle'; c.lineJoin = 'round';
    if (borde) { c.strokeStyle = borde; c.lineWidth = grueso; c.strokeText(t, x, y); }
    c.fillStyle = color; c.fillText(t, x, y);
  }
  /* Fracción con raya horizontal, centrada en x, y */
  function fraccion(c, f, x, y, op = {}) {
    const tam = op.tam || 14;
    if (f.d === 1) return texto(c, String(f.n), x, y, op);
    c.strokeStyle = op.borde === null ? 'transparent' : (op.borde || C.linea); c.lineWidth = 4; c.lineCap = 'round';
    const w = tam * (String(Math.max(f.n, f.d)).length > 1 ? .75 : .45);
    c.beginPath(); c.moveTo(x - w, y); c.lineTo(x + w, y); c.stroke();
    texto(c, String(f.n), x, y - tam * .62, op); texto(c, String(f.d), x, y + tam * .7, op);
    c.strokeStyle = op.color || '#fff'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x + w, y); c.stroke();
  }

  /* ---------- Terreno (casillas de 32) ---------- */
  function terreno(c, t, x, y, col, fil, tiempo, vecino, conPasto) {
    const r = s => azar(col, fil, s);
    const plano = (a, b) => {
      c.fillStyle = a; c.fillRect(x, y, 32.5, 32.5); c.fillStyle = b;
      for (let i = 0; i < 3; i++) c.fillRect(x + 3 + r(i) * 24, y + 3 + r(i + 9) * 25, 3, 1.6);
    };
    if (t === '~' || t === 'B') {
      c.fillStyle = C.agua; c.fillRect(x, y, 32.5, 32.5);
      const o = Math.sin(tiempo * 1.4 + col * 1.7 + fil) * 3;
      c.strokeStyle = C.agua2; c.lineWidth = 1.6; c.lineCap = 'round';
      if (r(1) > .35) { c.beginPath(); c.arc(x + 9 + r(2) * 14 + o, y + 10 + r(3) * 14, 5, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
      c.fillStyle = C.espuma; const e = 2.2 + Math.sin(tiempo * 2 + col + fil) * .8;
      if (!vecino(0, -1)) c.fillRect(x, y, 32.5, e + 1.4);
      if (!vecino(0, 1)) c.fillRect(x, y + 32 - e, 32.5, e);
      if (!vecino(-1, 0)) c.fillRect(x, y, e, 32.5);
      if (!vecino(1, 0)) c.fillRect(x + 32 - e, y, e, 32.5);
    }
    else if (t === 'h') {
      c.fillStyle = '#a9dcf0'; c.fillRect(x, y, 32.5, 32.5); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.6; c.lineCap = 'round';
      const m = 5 + r(1) * 14; c.beginPath(); c.moveTo(x + m, y + 6 + r(2) * 8); c.lineTo(x + m - 5, y + 14 + r(2) * 8); if (r(3) > .5) { c.moveTo(x + m + 8, y + 13); c.lineTo(x + m, y + 27); } c.stroke();
    }
    else if (t === ',') plano(C.arena, C.arena2);
    else if (t === '-') plano(C.camino, C.camino2);
    else if (t === 'p') {
      c.fillStyle = (col + fil) % 2 ? C.piso : C.piso2; c.fillRect(x, y, 32.5, 32.5);
      c.strokeStyle = 'rgba(43,33,64,.16)'; c.lineWidth = 1; c.strokeRect(x + .5, y + .5, 31, 31);
      if (r(4) > .8) { c.beginPath(); c.moveTo(x + 6, y + 8); c.lineTo(x + 14, y + 15); c.lineTo(x + 12, y + 24); c.stroke(); }
    }
    else plano(C.pasto, C.pasto2);
    if (t === ',' || t === '-' || t === 'h') {        // el pasto se asoma sobre la arena y el camino
      c.fillStyle = C.pasto; c.beginPath();
      for (let i = 0; i < 4; i++) {
        const k = 4 + i * 8, m = 2.5 + r(i + 20) * 3.5;
        if (conPasto(0, -1)) { c.moveTo(x + k, y); c.ellipse(x + k, y, 5, m, 0, 0, TAU); }
        if (conPasto(0, 1)) { c.moveTo(x + k, y + 32); c.ellipse(x + k, y + 32, 5, m, 0, Math.PI, TAU); }
        if (conPasto(-1, 0)) { c.moveTo(x, y + k); c.ellipse(x, y + k, m, 5, 0, -Math.PI / 2, Math.PI / 2); }
        if (conPasto(1, 0)) { c.moveTo(x + 32, y + k); c.ellipse(x + 32, y + k, m, 5, 0, Math.PI / 2, Math.PI * 1.5); }
      }
      c.fill();
    }
    if (t === 'u') { const k = C.joya[Math.floor(r(5) * 8)]; elipse(c, x + 15, y + 17, 11, 7, k, C.linea, 1.2); elipse(c, x + 26, y + 11, 3, 2, k, C.linea, 1); elipse(c, x + 12, y + 15, 4, 1.6, 'rgba(255,255,255,.5)', null); }
    if (t === 'f') for (let i = 0; i < 3; i++) {
      const a = x + 7 + i * 9, b = y + 9 + r(i) * 14;
      elipse(c, a, b, 3.4, 3.4, ['#ff8fa3', '#fff4d9', '#c26be8'][i], C.linea, 1); elipse(c, a, b, 1.2, 1.2, C.joya[2], null);
    }
  }
  function puente(c, x, y, roto) {
    for (let i = 0; i < 4; i++) {
      if (roto && i % 2) continue;
      c.save(); c.translate(x + 4 + i * 8, y + 16); if (roto) c.rotate(i ? .3 : -.24);
      caja(c, -3.6, -16, 7.2, 32, 1, '#c08a52', C.linea, 1.2); c.restore();
    }
  }
  function muro(c, x, y, col, fil, abajo) {
    c.fillStyle = C.roca; c.fillRect(x, y, 32.5, 32.5);
    c.fillStyle = C.roca2; c.beginPath(); c.roundRect(x + 2, y + 2, 28, abajo ? 14 : 28, 5); c.fill();
    if (abajo) {
      c.fillStyle = C.roca3; c.fillRect(x, y + 18, 32.5, 14.5); c.strokeStyle = C.linea; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(x, y + 18); c.lineTo(x + 32, y + 18);
      const m = 8 + azar(col, fil) * 16; c.moveTo(x + m, y + 18); c.lineTo(x + m, y + 32); c.moveTo(x, y + 32); c.lineTo(x + 32, y + 32); c.stroke();
    }
  }

  /* ---------- Cosas con altura: x, y es el punto donde tocan el suelo ---------- */
  const cosas = {
    T(c, x, y, a = 0) {
      if (C.arbol === 'hongo') {
        sombra(c, x, y - 2, 13); c.beginPath(); c.moveTo(x - 5, y - 2); c.quadraticCurveTo(x - 2, y - 14, x - 4, y - 24); c.lineTo(x + 4, y - 24); c.quadraticCurveTo(x + 2, y - 14, x + 5, y - 2); c.closePath(); forma(c, '#fbeed6');
        const o = a * .8; c.beginPath(); c.moveTo(x - 17 + o, y - 22); c.bezierCurveTo(x - 16 + o, y - 46, x + 16 + o, y - 46, x + 17 + o, y - 22); c.quadraticCurveTo(x + o, y - 15, x - 17 + o, y - 22); c.closePath(); forma(c, C.hoja);
        for (const [m, n, r] of [[-7, -29, 3.4], [5, -34, 2.8], [9, -25, 2.4]]) elipse(c, x + m + o, y + n, r, r * .8, C.hoja2, null);
        return;
      }
      if (C.pino) {                    // pino nevado
        sombra(c, x, y - 2, 14); caja(c, x - 3, y - 10, 6, 9, 1, C.tronco);
        for (let i = 0; i < 3; i++) { const w = 16 - i * 4, q = y - 8 - i * 10, d = a * i; poli(c, [[x - w + d, q], [x + w + d, q], [x + d * 1.4, q - 18]], C.hoja, C.linea, 1.5); poli(c, [[x - w * .42 + d, q - 10], [x + w * .42 + d, q - 10], [x + d * 1.4, q - 17]], C.hoja2, null); }
        return;
      }
      sombra(c, x, y - 2, 15); caja(c, x - 3.5, y - 14, 7, 13, 2, C.tronco);
      elipse(c, x, y - 25, 16, 15, C.hoja); elipse(c, x - 4 + a * 2, y - 30, 8, 6, C.hoja2, null);
    },
    P(c, x, y, a = 0) {
      sombra(c, x, y - 2, 12); c.beginPath(); c.moveTo(x - 3, y - 2); c.quadraticCurveTo(x + 4, y - 20, x + 1, y - 36); c.lineTo(x + 6, y - 36); c.quadraticCurveTo(x + 9, y - 18, x + 4, y - 2); c.closePath(); forma(c, C.tronco);
      for (let i = 0; i < 6; i++) { c.save(); c.translate(x + 3, y - 37); c.rotate(i * TAU / 6 + a * .06); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -9, 20, 2); c.quadraticCurveTo(9, 0, 0, 0); forma(c, i % 2 ? C.hoja2 : C.hoja, C.linea, 1.2); c.restore(); }
    },
    C(c, x, y) { sombra(c, x, y - 1, 15); caja(c, x - 13, y - 9, 26, 9, 2, C.roca2); caja(c, x - 9, y - 42, 18, 34, 1, '#cfc6d6'); c.fillStyle = 'rgba(43,33,64,.14)'; c.fillRect(x + 2, y - 41, 6, 32); caja(c, x - 13, y - 49, 26, 8, 2, C.roca2); },
    R(c, x, y) { poli(c, [[x - 15, y - 2], [x - 13, y - 19], [x - 3, y - 29], [x + 10, y - 23], [x + 15, y - 8], [x + 12, y]], C.roca2); c.beginPath(); c.moveTo(x - 3, y - 28); c.lineTo(x + 1, y - 17); c.lineTo(x - 5, y - 10); c.lineTo(x - 1, y - 3); c.strokeStyle = C.linea; c.lineWidth = 1.4; c.stroke(); },
    H(c, x, y) {                       // casa: x, y es la esquina de arriba a la izquierda
      caja(c, x + 6, y + 18, 84, 46, 2, '#fff0cf'); caja(c, x + 38, y + 36, 20, 28, 9, C.tronco);
      caja(c, x + 14, y + 36, 15, 13, 2, '#8ed4dd'); caja(c, x + 67, y + 36, 15, 13, 2, '#8ed4dd');
      poli(c, [[x - 1, y + 25], [x + 15, y - 14], [x + 81, y - 14], [x + 97, y + 25]], C.techo);
      c.strokeStyle = 'rgba(43,33,64,.28)'; c.lineWidth = 1.4;
      for (let i = 1; i < 3; i++) { c.beginPath(); c.moveTo(x + 15 - i * 5, y - 14 + i * 13); c.lineTo(x + 81 + i * 5, y - 14 + i * 13); c.stroke(); }
    },
    fogata(c, x, y, t) {
      sombra(c, x, y - 2, 15); c.save(); c.translate(x, y - 5); c.rotate(.35); caja(c, -13, -3, 26, 6, 2, C.tronco); c.rotate(-.7); caja(c, -13, -3, 26, 6, 2, C.tronco); c.restore();
      const h = Math.sin(t * 9) * 2;
      c.beginPath(); c.moveTo(x - 9, y - 7); c.quadraticCurveTo(x - 9, y - 19, x + h, y - 32 - h); c.quadraticCurveTo(x + 11, y - 17, x + 9, y - 7); c.closePath(); forma(c, '#ff8f5a'); elipse(c, x, y - 11, 4, 6, '#ffe07a', null);
    },
    letrero(c, x, y) { sombra(c, x, y - 1, 10); caja(c, x - 2.5, y - 16, 5, 16, 1, C.tronco); caja(c, x - 14, y - 31, 28, 17, 2, '#c99358'); c.strokeStyle = C.linea; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x - 9, y - 25); c.lineTo(x + 9, y - 25); c.moveTo(x - 9, y - 20); c.lineTo(x + 5, y - 20); c.stroke(); },
    mural(c, x, y, t, listo) {         // gris: cerrado. Con colores: arco abierto por donde se pasa
      if (!listo) {
        sombra(c, x, y - 1, 17); caja(c, x - 17, y - 48, 34, 47, 2, C.tronco); caja(c, x - 13, y - 44, 26, 36, 1, '#c9c4d0');
        c.strokeStyle = '#8f8a99'; c.lineWidth = 1.2; c.beginPath(); for (let i = 1; i < 3; i++) { c.moveTo(x - 13 + i * 8.7, y - 44); c.lineTo(x - 13 + i * 8.7, y - 8); c.moveTo(x - 13, y - 44 + i * 12); c.lineTo(x + 13, y - 44 + i * 12); } c.stroke();
        texto(c, '?', x, y - 26 + Math.sin(t * 3) * 1.5, { tam: 17 });
      } else { for (const k of [-17, 12]) caja(c, x + k, y - 48, 5, 47, 1, C.tronco); for (let i = 0; i < 6; i++) caja(c, x - 17 + i * 5.7, y - 54, 5.7, 9, 1, C.joya[i], C.linea, 1); }
    },
    luna(c, x, y, t, listo) {          // puerta de piedra con una luna incompleta
      const arco = () => { c.beginPath(); c.moveTo(x - 17, y - 1); c.lineTo(x - 17, y - 36); c.arc(x, y - 36, 17, Math.PI, 0); c.lineTo(x + 17, y - 1); };
      if (!listo) { sombra(c, x, y - 1, 18); arco(); c.closePath(); forma(c, C.roca2, C.linea, 2); }
      else { arco(); c.strokeStyle = C.linea; c.lineWidth = 7; c.stroke(); arco(); c.strokeStyle = C.roca2; c.lineWidth = 4; c.stroke(); }
      const q = y - (listo ? 54 : 30), r = listo ? 7 : 10.5; elipse(c, x, q, r, r, '#46507a', C.linea, 1.6);
      c.beginPath(); c.moveTo(x, q); c.arc(x, q, r, -Math.PI / 2, listo ? Math.PI * 1.5 : Math.PI + Math.sin(t * 2) * .08); c.closePath(); forma(c, '#ffe6a0', C.linea, 1.4);
    },
    balanza(c, x, y, t, listo) {       // puerta con una balanza: torcida si está cerrada
      const g = listo ? 0 : .3 + Math.sin(t * 2) * .05;
      if (!listo) { sombra(c, x, y - 1, 18); caja(c, x - 17, y - 50, 34, 49, 3, C.roca2, C.linea, 2); caja(c, x - 13, y - 46, 26, 41, 2, '#ecdcb9', C.linea, 1.2); }
      else { for (const k of [-19, 13]) caja(c, x + k, y - 50, 6, 49, 1, C.roca2, C.linea, 1.6); caja(c, x - 21, y - 58, 42, 9, 2, C.roca2, C.linea, 1.6); }
      c.save(); c.translate(x, y - (listo ? 62 : 32)); const k = listo ? .7 : 1; c.scale(k, k); caja(c, -1.6, -4, 3.2, 22, 1, '#dc9f1d', C.linea, 1); c.rotate(g); caja(c, -12, -6, 24, 3, 1, '#dc9f1d', C.linea, 1);
      for (const m of [-11, 11]) { c.beginPath(); c.arc(m, 3, 5, 0, Math.PI); c.closePath(); forma(c, '#ffc845', C.linea, 1); } c.restore();
    },
    resorte(c, x, y, t) {              // hongo saltarín
      const s = Math.sin(t * 4) * 1.5; sombra(c, x, y - 1, 17); caja(c, x - 6, y - 11, 12, 10, 3, '#fbeed6', C.linea, 1.6);
      c.beginPath(); c.moveTo(x - 18, y - 9); c.bezierCurveTo(x - 17, y - 26 - s, x + 17, y - 26 - s, x + 18, y - 9); c.quadraticCurveTo(x, y - 4, x - 18, y - 9); c.closePath(); forma(c, '#4cc9f0', C.linea, 2);
      for (const [m, n, r] of [[-8, -14, 3], [1, -18, 3.4], [9, -13, 2.6]]) elipse(c, x + m, y + n - s * .6, r, r * .75, '#fff4d9', null);
      const q = y - 36 - Math.abs(s) * 2.4; poli(c, [[x, q], [x + 8, q + 9], [x - 8, q + 9]], '#ffc845', C.linea, 1.6);
    },
    taller(c, x, y) {                  // mesa de trabajo con toldo y un círculo partido
      sombra(c, x, y - 1, 20); for (const k of [-16, 13]) caja(c, x + k, y - 44, 3.5, 44, 1, C.tronco, C.linea, 1.3);
      caja(c, x - 18, y - 17, 36, 7, 2, '#c99358'); caja(c, x - 14, y - 10, 28, 8, 1, C.tronco);
      for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x, y - 24); c.arc(x, y - 24, 6.5, i * TAU / 4, (i + 1) * TAU / 4); c.closePath(); forma(c, i < 3 ? '#ffc845' : '#fff4d9', C.linea, 1.1); }
      for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x - 20 + i * 10, y - 38); c.lineTo(x - 17 + i * 8.5, y - 54); c.lineTo(x - 8.5 + i * 8.5, y - 54); c.lineTo(x - 10 + i * 10, y - 38); c.arc(x - 15 + i * 10, y - 38, 5, 0, Math.PI); c.closePath(); forma(c, i % 2 ? '#fff4d9' : '#4cc9d8', C.linea, 1.3); }
    },
    barco(c, x, y, t) {
      const o = Math.sin(t * 1.6) * 1.6; caja(c, x - 2, y - 58 + o, 4, 46, 1, C.tronco);
      poli(c, [[x + 3, y - 56 + o], [x + 27, y - 24 + o], [x + 3, y - 20 + o]], '#fff4d9'); poli(c, [[x - 3, y - 48 + o], [x - 20, y - 24 + o], [x - 3, y - 20 + o]], '#ff5d73');
      c.beginPath(); c.moveTo(x - 30, y - 16 + o); c.lineTo(x + 32, y - 16 + o); c.quadraticCurveTo(x + 24, y + 4 + o, x, y + 4 + o); c.quadraticCurveTo(x - 22, y + 4 + o, x - 30, y - 16 + o); forma(c, '#b9773f');
    },
    altar(c, x, y, t, listo) {
      sombra(c, x, y - 1, 18); caja(c, x - 16, y - 9, 32, 9, 2, C.roca); caja(c, x - 11, y - 25, 22, 17, 2, C.roca2);
      const o = listo ? 0 : Math.sin(t * 2.4) * 2.5;
      // círculo partido que se completa cuando el altar está resuelto
      for (let i = 0; i < 4; i++) { const s = listo ? 0 : 2.4, g = i * TAU / 4 + TAU / 8; c.beginPath(); c.moveTo(x + Math.cos(g) * s, y - 38 + o + Math.sin(g) * s); c.arc(x + Math.cos(g) * s, y - 38 + o + Math.sin(g) * s, 9, i * TAU / 4, (i + 1) * TAU / 4); c.closePath(); forma(c, listo ? '#ffc845' : '#4cc9f0', C.linea, 1.2); }
    },
    cofre(c, x, y, t, abierto, color = '#b9773f', grande = false) {
      c.save(); c.translate(x, y); if (grande) c.scale(1.35, 1.35); sombra(c, 0, -1, 16);
      if (abierto) { caja(c, -14, -29, 28, 13, [6, 6, 0, 0], C.roca3); caja(c, -14, -17, 28, 16, 2, color); c.fillStyle = C.linea; c.fillRect(-11, -16, 22, 4); }
      else { caja(c, -14, -16, 28, 15, 2, color); caja(c, -14, -25, 28, 11, [7, 7, 1, 1], color); caja(c, -4, -18, 8, 9, 2, '#ffc845'); elipse(c, 0, -14.5, 1.4, 1.8, C.linea, null); }
      c.restore();
    },
    manzana(c, x, y, t) {
      const o = Math.sin(t * 3 + x) * 1.6; sombra(c, x, y - 4, 7); y += o;
      c.beginPath(); c.arc(x + 3, y - 13, 9, Math.PI * .5, Math.PI * 1.5); c.closePath(); forma(c, '#e5484d'); c.beginPath(); c.ellipse(x + 3, y - 13, 3.4, 7, 0, Math.PI * .5, Math.PI * 1.5); c.closePath(); forma(c, '#fff4d9', null);
      c.beginPath(); c.moveTo(x + 2, y - 22); c.lineTo(x + 4, y - 27); c.strokeStyle = C.linea; c.lineWidth = 2; c.stroke();
    }
  };

  /* ---------- La Joya ----------
     tengo: lista de fragmentos (1 a 8). null = joya completa.
     separar: distancia de cada fragmento al centro (para romperla). */
  function joya(c, x, y, r, { tengo = null, separar = 0, giro = 0 } = {}) {
    const { partes, fragmentos } = JUEGO.datos.joya; let acum = 0;
    fragmentos.forEach((n, i) => {
      const a = acum / partes * TAU - Math.PI / 2, b = (acum + n) / partes * TAU - Math.PI / 2; acum += n;
      const m = (a + b) / 2, esta = !tengo || tengo.includes(i + 1);
      c.save(); c.translate(x + Math.cos(m) * separar, y + Math.sin(m) * separar); c.rotate(giro * (i % 2 ? 1 : -1));
      const punto = (g, k) => [Math.cos(g) * r * k, Math.sin(g) * r * k], p = [[0, 0], punto(a, 1)];
      for (let k = 1; k <= n; k++) p.push(punto(a + (b - a) * k / n, 1));
      if (!esta) c.setLineDash([4, 4]);
      poli(c, p, esta ? C.joya[i] : 'rgba(43,33,64,.1)', esta ? C.linea : 'rgba(43,33,64,.45)', esta ? 2 : 1.4); c.setLineDash([]);
      if (esta) {
        c.fillStyle = 'rgba(255,255,255,.34)';
        for (let k = 0; k < n; k++) { const g = a + (b - a) * k / n, h = a + (b - a) * (k + 1) / n; c.beginPath(); c.moveTo(...punto(g, .96)); c.lineTo(...punto(h, .96)); c.lineTo(...punto(g, .6)); c.closePath(); c.fill(); }
      }
      c.restore();
    });
  }

  /* Corazón que se llena por mitades */
  function corazon(c, x, y, tam, lleno) {
    const camino = () => { c.beginPath(); c.moveTo(x, y + tam * .9); c.bezierCurveTo(x - tam * 1.5, y - tam * .1, x - tam * .8, y - tam * 1.15, x, y - tam * .35); c.bezierCurveTo(x + tam * .8, y - tam * 1.15, x + tam * 1.5, y - tam * .1, x, y + tam * .9); c.closePath(); };
    camino(); c.fillStyle = 'rgba(43,33,64,.55)'; c.fill();
    c.save(); camino(); c.clip(); c.fillStyle = '#ff5d73'; c.fillRect(x - tam * 1.5, y - tam * 1.5, tam * 3 * lleno, tam * 3); c.restore();
    camino(); c.strokeStyle = C.linea; c.lineWidth = 2; c.stroke();
  }
  function corazones(c, x, y, p) { for (let i = 0; i < p.corazones; i++) corazon(c, x + i * 24, y, 9.5, JUEGO.limitar(p.vida - i, 0, 1)); }

  return { TAU, azar, forma, elipse, caja, poli, sombra, texto, fraccion, terreno, puente, muro, cosas, joya, corazones };
})();
