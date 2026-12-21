/* PERSONAJES Y ENEMIGOS. x, y es el punto donde pisan. */
Object.assign(JUEGO.dibujo, (() => {
  const C = JUEGO.color, D = JUEGO.dibujo, { elipse, caja, poli, forma, sombra } = D;

  const ASPECTOS = {
    alba: { piel: '#c98a5e', pelo: '#3a2238', ropa: '#5b57c7', bufanda: '#ff5d73', largo: true },
    nilo: { piel: '#e0a878', pelo: '#7a3f22', ropa: '#2b8a8a', bufanda: '#ffc845' },
    numa: { piel: '#a86f4a', pelo: '#f3ecf7', ropa: '#a34a8f', bufanda: '#ffc845', largo: true, baston: true },
    tino: { piel: '#e8b48c', pelo: '#c25a2b', ropa: '#4f7f52', bufanda: '#f2dca4' },
    lia:  { piel: '#d79a6b', pelo: '#241a38', ropa: '#ff8f5a', bufanda: '#fff4d9', largo: true, bajita: true }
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
