/* PERSONAJES Y ENEMIGOS. x, y es el punto donde pisan. */
Object.assign(JUEGO.dibujo, (() => {
  const C = JUEGO.color, D = JUEGO.dibujo, { elipse, caja, poli, forma, sombra } = D;

  const ASPECTOS = {
    alba: { piel: '#c98a5e', pelo: '#3a2238', ropa: '#5b57c7', bufanda: '#ff5d73', largo: true },
    nilo: { piel: '#e0a878', pelo: '#7a3f22', ropa: '#2b8a8a', bufanda: '#ffc845' },
    numa: { piel: '#a86f4a', pelo: '#f3ecf7', ropa: '#a34a8f', bufanda: '#ffc845', largo: true, baston: true },
    tino: { piel: '#e8b48c', pelo: '#c25a2b', ropa: '#4f7f52', bufanda: '#f2dca4' },
    lia:  { piel: '#d79a6b', pelo: '#241a38', ropa: '#ff8f5a', bufanda: '#fff4d9', largo: true, bajita: true },
    acuarela: { piel: '#e8b48c', pelo: '#4c8ff0', ropa: '#fff4d9', bufanda: '#ff5d73', largo: true },
    oleo: { piel: '#8a5a3f', pelo: '#e9e2f2', ropa: '#2f7a4d', bufanda: '#ff8f5a' },
    tiza: { piel: '#f0c49c', pelo: '#e8c25a', ropa: '#c26be8', bufanda: '#fff', bajita: true },
    nieves: { piel: '#f0cdb0', pelo: '#dfe8f5', ropa: '#2c6c9c', bufanda: '#ffc845', largo: true },
    tempano: { piel: '#c98a5e', pelo: '#4a3550', ropa: '#c23350', bufanda: '#fff4d9' },
    copito: { piel: '#8a5a3f', pelo: '#2a1c33', ropa: '#4cc9d8', bufanda: '#ff5d73', bajita: true },
    romana: { piel: '#c98a5e', pelo: '#5b3a66', ropa: '#e09a3a', bufanda: '#33bfa6', largo: true },
    quilate: { piel: '#e8b48c', pelo: '#3a2238', ropa: '#6f4aa0', bufanda: '#ffc845' },
    gramo: { piel: '#a86f4a', pelo: '#c25a2b', ropa: '#33bfa6', bufanda: '#ffc845', bajita: true }
  };

  /* dir: abajo, arriba, izq, der. andar: 0 quieto, o un número que crece al caminar. */
  function persona(c, x, y, aspecto, dir = 'abajo', andar = 0, escala = 1) {
    const a = ASPECTOS[aspecto], p = Math.sin(andar * 11), lado = dir === 'izq' || dir === 'der', atras = dir === 'arriba';
    c.save(); c.translate(x, y); sombra(c, 0, -1, 10 * escala); c.scale(escala * (dir === 'izq' ? -1 : 1), escala * (a.bajita ? .85 : 1));
    const b = andar ? Math.abs(p) * -1.4 : 0;
    caja(c, -6 + (lado ? p * 3 : 0), -7 - (lado ? 0 : Math.max(0, p) * 2.4), 5, 7, 2, C.linea, null); caja(c, 1 - (lado ? p * 3 : 0), -7 - (lado ? 0 : Math.max(0, -p) * 2.4), 5, 7, 2, C.linea, null);
    c.translate(0, b);
    if (a.baston) { caja(c, 11, -34, 3, 34, 1, C.tronco, C.linea, 1); elipse(c, 12.5, -36, 4, 4, '#4cc9f0', C.linea, 1.2); }
    if (a.largo && !atras) caja(c, lado ? -10 : -9.5, -27, lado ? 11 : 19, 16, 5, a.pelo, C.linea, 1.4);
    poli(c, [[-6, -17], [6, -17], [8.5, -5], [-8.5, -5]], a.ropa);
    elipse(c, lado ? 5 + p * 3 : -8.5, -11, 2.8, 2.8, a.piel, C.linea, 1.2); if (!lado) elipse(c, 8.5, -11, 2.8, 2.8, a.piel, C.linea, 1.2);
    elipse(c, 0, -24, 9.5, 9, a.piel);
    c.beginPath();
    if (atras) c.ellipse(0, -24.5, 10, 9.6, 0, 0, D.TAU);
    else if (lado) { c.moveTo(5, -31.5); c.quadraticCurveTo(4, -25, -2, -25); c.lineTo(-3, -18); c.quadraticCurveTo(-12, -18, -10.5, -27); c.quadraticCurveTo(-7, -36, 5, -31.5); }
    else { c.moveTo(-10, -23); c.quadraticCurveTo(-11, -35, 0, -35); c.quadraticCurveTo(11, -35, 10, -23); c.quadraticCurveTo(7, -28, 2, -28.5); c.quadraticCurveTo(-5, -28, -10, -23); }
    c.closePath(); forma(c, a.pelo, C.linea, 1.4);
    if (a.largo && atras) caja(c, -8.5, -26, 17, 15, 5, a.pelo, null);
    caja(c, -7, -18, 14, 4.4, 2.2, a.bufanda, C.linea, 1.2); if (lado || atras) poli(c, [[-5, -16], [-14 - Math.abs(p) * 2, -13 + p], [-12, -9 + p], [-4, -13.5]], a.bufanda, C.linea, 1.2);
    if (lado) elipse(c, 5, -23, 1.5, 2.1, C.linea, null);
    else if (!atras) { elipse(c, -3.6, -23, 1.5, 2.1, C.linea, null); elipse(c, 3.6, -23, 1.5, 2.1, C.linea, null); }
    c.restore();
  }

  const ojos = (c, x, y, s = 1) => { for (const k of [-1, 1]) { elipse(c, x + k * 5 * s, y, 3.6 * s, 4.2 * s, '#fff', C.linea, 1.2); elipse(c, x + k * 5 * s - 1.2 * s, y + .8 * s, 1.6 * s, 2 * s, C.linea, null); } };
  const cejas = (c, x, y, s = 1) => { c.strokeStyle = C.linea; c.lineWidth = 2.2 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 9 * s, y - 3 * s); c.lineTo(x - 2 * s, y); c.moveTo(x + 9 * s, y - 3 * s); c.lineTo(x + 2 * s, y); c.stroke(); };

  /* Los enemigos miran a la izquierda; mira = 1 los voltea. */
  const enemigos = {
    gota(c, t, col) {
      const s = Math.sin(t * 5) * 1.6;
      c.beginPath(); c.moveTo(0, -36 - s); c.bezierCurveTo(8, -26, 18 + s, -18, 17 + s, -8); c.bezierCurveTo(16, 2, -16, 2, -17 - s, -8); c.bezierCurveTo(-18 - s, -18, -8, -26, 0, -36 - s); forma(c, col, C.linea, 2);
      elipse(c, 7, -20, 3, 4.6, 'rgba(255,255,255,.5)', null); ojos(c, -2, -13); cejas(c, -2, -18);
    },
    murcielago(c, t, col) {
      const a = Math.sin(t * 12) * 9;
      for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 8, -20); c.quadraticCurveTo(k * 22, -36 + a, k * 34, -22 + a); c.lineTo(k * 26, -16 + a * .6); c.lineTo(k * 20, -10 + a * .4); c.lineTo(k * 14, -13); c.lineTo(k * 8, -10); c.closePath(); forma(c, col, C.linea, 1.8); }
      poli(c, [[-9, -24], [-9, -37], [-2, -30]], col); poli(c, [[9, -24], [9, -37], [2, -30]], col);
      elipse(c, 0, -19, 12, 12, col, C.linea, 2); ojos(c, 0, -20, .9); cejas(c, 0, -25, .9); poli(c, [[-4, -13], [-1, -13], [-2.5, -8]], '#fff', C.linea, 1); poli(c, [[1, -13], [4, -13], [2.5, -8]], '#fff', C.linea, 1);
    },
    erizo(c, t, col) {
      const p = Math.sin(t * 12) * 2; caja(c, -12 + p, -5, 7, 5, 2, C.linea, null); caja(c, 6 - p, -5, 7, 5, 2, C.linea, null);
      const pts = []; for (let i = 0; i <= 16; i++) { const g = Math.PI + i / 16 * Math.PI, r = i % 2 ? 29 : 19; pts.push([4 + Math.cos(g) * r, -5 + Math.sin(g) * r * .98]); } poli(c, pts, C.roca2, C.linea, 2);
      c.beginPath(); c.moveTo(12, -3); c.quadraticCurveTo(8, -20, -8, -20); c.quadraticCurveTo(-18, -16, -25, -7); c.quadraticCurveTo(-22, -2, 12, -3); forma(c, col, C.linea, 2);
      elipse(c, -25, -8, 3, 3, C.linea, null); ojos(c, -10, -13, .75); cejas(c, -10, -17, .75);
    },
    mancha(c, t, col) {
      const s = Math.sin(t * 5) * 1.6, p = [];
      for (let i = 0; i < 18; i++) { const g = i / 18 * D.TAU, r = (i % 2 ? 19 : 14) + Math.sin(t * 4 + i * 2) * 1.4; p.push([Math.cos(g) * r * 1.1, -16 - s + Math.sin(g) * r * .85]); }
      poli(c, p, col, C.linea, 2); elipse(c, 19, -35 + s, 3, 3, col, C.linea, 1.4); elipse(c, -20, -31 - s, 2.2, 2.2, col, C.linea, 1.4); elipse(c, 8, -23, 4, 2.6, 'rgba(255,255,255,.5)', null); ojos(c, -2, -16); cejas(c, -2, -21);
    },
    marco(c, t, col) {
      const g = Math.sin(t * 3) * .08; c.save(); c.translate(0, -20); c.rotate(g);
      caja(c, -20, -21, 40, 40, 3, col, C.linea, 2.2); caja(c, -14, -15, 28, 28, 1, '#fff4d9', C.linea, 1.6);
      c.save(); c.beginPath(); c.rect(-13, -14, 26, 26); c.clip(); c.fillStyle = '#8ed4dd'; c.fillRect(-14, -15, 28, 28); c.fillStyle = '#7ed36b'; c.beginPath(); c.arc(4, 20, 18, 0, D.TAU); c.fill(); c.restore();
      ojos(c, 0, -3, .95); cejas(c, 0, -8, .95); c.beginPath(); c.moveTo(-5, 7); c.lineTo(-2, 4); c.lineTo(1, 7); c.lineTo(4, 4); c.strokeStyle = C.linea; c.lineWidth = 1.8; c.stroke(); c.restore();
    },
    pincel(c, t, col) {
      const g = Math.sin(t * 9) * .06; c.save(); c.rotate(g);
      caja(c, -4, -62, 8, 30, 4, '#e0a868', C.linea, 2); caja(c, -8, -36, 16, 9, 1, '#c9c4d0', C.linea, 2);
      c.beginPath(); c.moveTo(-9, -27); c.quadraticCurveTo(-20, -8, -9, 0); c.lineTo(9, 0); c.quadraticCurveTo(20, -8, 9, -27); c.closePath(); forma(c, col, C.linea, 2); ojos(c, -2, -14, .8); cejas(c, -2, -19, .8); c.restore();
    },
    hongo(c, t, col) {
      const s = Math.sin(t * 5) * 1.4; for (const k of [-8, 8]) elipse(c, k, -2, 5, 3, C.linea, null);
      c.beginPath(); c.moveTo(-11, -3); c.quadraticCurveTo(-9, -14, -10, -20); c.lineTo(10, -20); c.quadraticCurveTo(9, -14, 11, -3); c.closePath(); forma(c, '#fbeed6', C.linea, 2);
      c.beginPath(); c.moveTo(-22, -18); c.bezierCurveTo(-20, -44 - s, 20, -44 - s, 22, -18); c.quadraticCurveTo(0, -12, -22, -18); c.closePath(); forma(c, col, C.linea, 2);
      for (const [x, y, r] of [[-10, -26, 3.6], [3, -32, 4], [13, -23, 3]]) elipse(c, x, y - s * .5, r, r * .8, '#fff4d9', null); ojos(c, -1, -10, .72); cejas(c, -1, -14, .72);
    },
    polilla(c, t, col) {
      const a = Math.sin(t * 14) * .3; for (const k of [-1, 1]) { c.save(); c.translate(k * 5, -20); c.scale(k * (1 - Math.abs(a)), 1); c.beginPath(); c.moveTo(0, -4); c.bezierCurveTo(10, -24, 32, -22, 30, -6); c.quadraticCurveTo(26, 2, 14, 2); c.quadraticCurveTo(26, 6, 20, 16); c.quadraticCurveTo(8, 18, 0, 4); c.closePath(); forma(c, col, C.linea, 1.8); elipse(c, 19, -8, 4.4, 4.4, '#fff4d9', C.linea, 1.2); c.restore(); }
      elipse(c, 0, -17, 8, 13, '#6b4a5c', C.linea, 2); c.strokeStyle = C.linea; c.lineWidth = 2; c.beginPath(); c.moveTo(-3, -29); c.quadraticCurveTo(-8, -38, -12, -37); c.moveTo(3, -29); c.quadraticCurveTo(8, -38, 12, -37); c.stroke(); ojos(c, 0, -22, .7); cejas(c, 0, -26, .7);
    },
    pesa(c, t, col) {
      c.beginPath(); c.arc(0, -41, 8, 0, D.TAU); c.strokeStyle = C.linea; c.lineWidth = 8; c.stroke(); c.strokeStyle = col; c.lineWidth = 4.4; c.stroke();
      poli(c, [[-15, -34], [15, -34], [24, 0], [-24, 0]], col, C.linea, 2.2); poli(c, [[-11, -30], [-4, -30], [-9, -5], [-17, -5]], 'rgba(255,255,255,.3)', null); ojos(c, -1, -17, 1); cejas(c, -1, -23, 1);
    },
    desnivel(c, t, col) {              // una balanza gigante con mal genio
      const g = Math.sin(t * 1.8) * .22; caja(c, -30, -10, 60, 10, 3, col, C.linea, 2.4); poli(c, [[-7, -10], [7, -10], [5, -82], [-5, -82]], col, C.linea, 2.2);
      c.save(); c.translate(0, -84); c.rotate(g); caja(c, -46, -4, 92, 8, 3, col, C.linea, 2.2); c.restore();
      for (const k of [-1, 1]) { const x = k * 43 * Math.cos(g), y = -84 + k * 43 * Math.sin(g); c.strokeStyle = C.linea; c.lineWidth = 1.8; c.beginPath(); c.moveTo(x - 15, y + 28); c.lineTo(x, y); c.lineTo(x + 15, y + 28); c.stroke(); c.beginPath(); c.arc(x, y + 28, 17, 0, Math.PI); c.closePath(); forma(c, k < 0 ? '#ff5d73' : '#4cc9d8', C.linea, 2.2); }
      elipse(c, 0, -52, 20, 19, '#fff4d9', C.linea, 2.4); ojos(c, -2, -54, 1.3); cejas(c, -2, -62, 1.3); c.beginPath(); c.moveTo(-10, -41); c.quadraticCurveTo(-2, -46, 6, -40); c.strokeStyle = C.linea; c.lineWidth = 2.2; c.stroke();
    },
    muneco(c, t, col) {               // le falta un pedazo de la panza
      const s = Math.sin(t * 4) * 1.2; elipse(c, 0, -13, 17, 14, col, C.linea, 2); poli(c, [[4, -20], [8, -15], [5, -10], [11, -6], [8, -1], [16, -4], [18.5, -13], [15, -21]], '#7f97b8', C.linea, 1.6);
      c.strokeStyle = '#6b5570'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-12, -28); c.lineTo(-24, -36 + s); c.moveTo(12, -28); c.lineTo(23, -34 - s); c.stroke();
      elipse(c, 0, -36 + s * .5, 12, 11, col, C.linea, 2); caja(c, -11, -29 + s * .5, 22, 5, 2, '#c23350', C.linea, 1.4); poli(c, [[-5, -36 + s * .5], [-19, -33 + s * .5], [-5, -32 + s * .5]], '#ff8f5a', C.linea, 1.4); ojos(c, 0, -40 + s * .5, .7); cejas(c, 0, -44 + s * .5, .7);
      caja(c, -9, -59 + s * .5, 18, 12, 1, C.linea, null); caja(c, -14, -49 + s * .5, 28, 4, 1, C.linea, null);
    },
    copo(c, t, col) {
      c.save(); c.translate(0, -20); c.rotate(t * .8);
      for (let i = 0; i < 6; i++) { if (i === 1) continue; c.save(); c.rotate(i * D.TAU / 6); caja(c, -3, -25, 6, 24, 2, col, C.linea, 1.8); poli(c, [[0, -13], [-8, -21], [-5, -23], [0, -18], [5, -23], [8, -21]], col, C.linea, 1.4); c.restore(); }
      c.restore(); elipse(c, 0, -20, 12, 12, '#f4fbff', C.linea, 2); ojos(c, 0, -20, .85); cejas(c, 0, -25, .85);
    },
    sombra(c, t, col) {
      const p = [[-16, 0]]; for (let i = 0; i <= 6; i++) p.push([-16 + i * 5.3, (i % 2 ? -6 : 0) + Math.sin(t * 5 + i) * 1.5]); p.push([17, -26], [10, -42], [-1, -47], [-12, -42], [-17, -26]);
      poli(c, p, col, C.linea, 2); elipse(c, 2, -15, 7, 7, '#d8d2f5', C.linea, 1.6); ojos(c, -2, -31, 1.05); cejas(c, -2, -37, 1.05);
    },
    eclipse(c, t, col) {               // una luna grande a la que le falta un pedazo
      c.save(); c.translate(0, -44); c.rotate(Math.sin(t * 1.6) * .08); elipse(c, 0, 0, 42, 42, '#3b3f6b', C.linea, 2.6);
      // luna con el borde de atrás roto en picos, y tres pedazos sueltos flotando
      c.beginPath(); c.arc(0, 0, 42, Math.PI * .42, Math.PI * 1.5); [[8, -30], [1, -20], [14, -10], [6, 2], [18, 10], [9, 20], [16, 30]].forEach(q => c.lineTo(...q)); c.closePath(); forma(c, col, C.linea, 2.6);
      [[36, -34, 8], [50, -8, 6], [42, 22, 7]].forEach(([x, y, r], i) => { const q = y + Math.sin(t * 2 + i * 2) * 4; poli(c, [[x - r, q + r * .6], [x, q - r], [x + r, q + r * .4], [x + r * .2, q + r]], col, C.linea, 1.8); });
      elipse(c, -24, 18, 6, 5, '#e8c56a', C.linea, 1.4); elipse(c, -8, 30, 4, 3.4, '#e8c56a', C.linea, 1.2); elipse(c, -30, -12, 3.6, 3, '#e8c56a', C.linea, 1.2);
      ojos(c, -12, -8, 1.8); cejas(c, -12, -18, 1.8); c.beginPath(); c.arc(-14, 20, 9, Math.PI * 1.15, Math.PI * 1.85); c.strokeStyle = C.linea; c.lineWidth = 2.6; c.stroke(); c.restore();
    },
    borron(c, t, col) {
      const p = []; for (let i = 0; i <= 14; i++) { const g = Math.PI + i / 14 * Math.PI, r = i % 2 ? 50 : 42; p.push([Math.cos(g) * r, -2 + Math.sin(g) * (r + 34 + Math.sin(t * 3 + i) * 3)]); }
      poli(c, p, col, C.linea, 2.6);
      [[-24, -20, 0], [20, -28, 1], [2, -10, 2], [-8, -70, 5]].forEach(([x, y, k]) => elipse(c, x, y + Math.sin(t * 2 + k) * 2, 7, 5, C.joya[k], C.linea, 1.4));
      ojos(c, -4, -50, 1.9); cejas(c, -4, -60, 1.9); c.beginPath(); c.moveTo(-20, -32); for (let i = 1; i < 7; i++) c.lineTo(-20 + i * 5.4, -32 + (i % 2 ? 5 : 0)); c.strokeStyle = '#fff4d9'; c.lineWidth = 2.4; c.stroke();
    },
    golem(c, t, col) {
      const s = Math.sin(t * 2.4) * 1.6;
      caja(c, -24, -18, 19, 18, 4, C.roca3, C.linea, 2); caja(c, 6, -18, 19, 18, 4, C.roca3, C.linea, 2);
      caja(c, -46, -62 + s, 18, 42, 8, col, C.linea, 2); caja(c, 28, -62 - s, 18, 42, 8, col, C.linea, 2);
      poli(c, [[-32, -70 + s], [32, -70 + s], [24, -14], [-24, -14]], col, C.linea, 2.4);
      caja(c, -20, -94 + s, 40, 30, 7, C.roca2, C.linea, 2.4); caja(c, -14, -84 + s, 28, 9, 4, C.linea, null);
      for (const k of [-6, 6]) elipse(c, k, -79.5 + s, 3.4, 3.4, '#ffc845', null);
      poli(c, [[0, -30 + s], [-10, -53 + s], [10, -53 + s]], C.joya[0], C.linea, 2); c.beginPath(); c.moveTo(18, -66); c.lineTo(12, -56); c.lineTo(20, -48); c.strokeStyle = C.linea; c.lineWidth = 1.6; c.stroke();
    }
  };
  function enemigo(c, x, y, ficha, t, { mira = -1, escala = 1, aplastar = 0 } = {}) {
    c.save(); c.translate(x, y); c.scale(-mira * escala * ficha.tamano * (1 + aplastar), escala * ficha.tamano * (1 - aplastar)); enemigos[ficha.dibujo](c, t, ficha.color); c.restore();
  }

  function hechicero(c, x, y, t, e = 1) {
    c.save(); c.translate(x, y + Math.sin(t * 2) * 5); c.scale(e, e);
    poli(c, [[-26, 0], [-18, 9], [-10, 1], [0, 11], [10, 1], [18, 9], [26, 0], [13, -46], [-13, -46]], '#46306b', C.linea, 2.4); poli(c, [[-6, 2], [0, 9], [6, 2], [3, -44], [-3, -44]], '#6d3f8f', null);
    poli(c, [[13, -44], [38, -62], [42, -55], [17, -32]], '#46306b', C.linea, 2); elipse(c, 41, -60, 5, 5, '#b9e07a', C.linea, 1.6);
    elipse(c, 0, -56, 14, 14, '#b9e07a', C.linea, 2.2);
    poli(c, [[-10, -48], [0, -30], [10, -48], [0, -44]], '#e9e2f2', C.linea, 1.6); ojos(c, 0, -57, 1); cejas(c, 0, -62, 1.1);
    poli(c, [[-22, -64], [22, -64], [9, -72], [15, -100], [1, -92], [-9, -72]], '#2f1f4d', C.linea, 2.4); caja(c, -10, -72, 20, 5, 1, '#ff5d73', C.linea, 1.4);
    c.strokeStyle = '#8a5a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(44, -88); c.lineTo(38, 0); c.stroke(); elipse(c, 44, -92, 8, 8, '#c8ff5a', C.linea, 2);
    c.restore();
  }
  return { persona, enemigo, hechicero };
})());
