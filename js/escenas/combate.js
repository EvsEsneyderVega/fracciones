/* COMBATE lateral: avanzar, retroceder, saltar y disparar fracciones.
   Regla: hay que dejar la vida del enemigo JUSTO en 0. Si te pasas, recupera una parte.
   Las fichas de los enemigos están en datos/enemigos.js */
JUEGO.escenas.combate = (() => {
  const D = JUEGO.dibujo, F = JUEGO.frac, C = JUEGO.color, L = JUEGO.limitar;
  const SUELO = 296, GRAVEDAD = 1100, CORRER = 175, SALTO = 445;
  const CHISPAS = 4, RECARGA = 0.95, ESPERA = 0.34;           // disparos disponibles y su recarga
  const CAJAS = { gota: [36, 34], murcielago: [40, 32], erizo: [50, 32], golem: [54, 90] };
  let datos, ficha, h, e, balas, ataques, polvo, estado, reloj, plataformas, cuenta, sacudida, ronda, partes, cam;

  const azar = (a, b) => a + Math.random() * (b - a);
  function explotar(x, y, col, n = 14) { for (let i = 0; i < n; i++) polvo.push({ x, y, vx: azar(-170, 170), vy: azar(-260, 30), t: azar(.4, .9), col, g: azar(0, 6), r: azar(4, 9) }); }
  function empezarRonda(n) { ronda = n; const v = F.leer(ficha.vida[n]); partes = v.d; e.vida = v.n; e.max = Math.max(v.n, v.d); }

  /* ---------- Conductas de los enemigos ---------- */
  const conductas = {
    salta(dt) {
      if (!e.enSuelo) return;
      e.vx = 0; if ((e.espera -= dt) <= 0) { e.vx = Math.sign(h.x - e.x || 1) * 115 * ficha.velocidad; e.vy = -360; e.enSuelo = false; e.espera = 1 / ficha.velocidad; }
    },
    vuela(dt) {
      e.vuela = true; e.fase = e.fase || 'flota'; e.espera -= dt;
      if (e.fase === 'flota') {
        e.vx += Math.sign(h.x - e.x) * 90 * dt * ficha.velocidad; e.vx = L(e.vx, -70, 70); e.y += (SUELO - 105 + Math.sin(JUEGO.tiempo * 3) * 10 - e.y) * dt * 3;
        if (e.espera <= 0) { e.fase = 'pica'; e.espera = 1.7 / ficha.velocidad; e.dura = e.espera; e.desde = e.y; e.vx = Math.sign(h.x - e.x || 1) * 150 * ficha.velocidad; }
      } else {
        const k = 1 - e.espera / e.dura; e.y = e.desde + Math.sin(L(k, 0, 1) * Math.PI) * (SUELO - 4 - e.desde);
        if (e.espera <= 0) { e.fase = 'flota'; e.espera = 1.7 / ficha.velocidad; }
      }
    },
    embiste(dt) {
      e.fase = e.fase || 'camina'; e.espera -= dt;
      if (e.fase === 'camina') { e.vx = Math.sign(h.x - e.x) * 45 * ficha.velocidad; if (e.espera <= 0) { e.fase = 'avisa'; e.espera = .7; } }
      else if (e.fase === 'avisa') { e.vx = 0; e.tiembla = true; if (e.espera <= 0) { e.fase = 'corre'; e.espera = 1.5; e.tiembla = false; e.vx = Math.sign(h.x - e.x || 1) * 280 * ficha.velocidad; } }
      else if (e.fase === 'corre') { if (e.x < 34 || e.x > 606 || e.espera <= 0) { e.fase = 'descansa'; e.espera = 1.3; e.vx = 0; } }
      else if (e.espera <= 0) { e.fase = 'camina'; e.espera = 1.2; }
    },
    golem(dt) {
      e.fase = e.fase || 'camina'; e.espera -= dt; const v = ficha.velocidad * (1 + ronda * .12);
      if (e.fase === 'camina') { e.vx = Math.sign(h.x - e.x) * 38 * v; if (e.espera <= 0) { e.fase = 'avisa'; e.espera = .75; e.turno = (e.turno || 0) + 1; } }
      else if (e.fase === 'avisa') {
        e.vx = 0; e.tiembla = true;
        if (e.espera <= 0) {
          e.tiembla = false;
          if (e.turno % 2) { e.vy = -300; e.enSuelo = false; e.pisa = true; e.fase = 'cae'; e.espera = 3; }
          else { const d = h.x - e.x; ataques.push({ tipo: 'piedra', x: e.x, y: e.y - 95, vx: L(d * .95, -260, 260), vy: -230, r: 11 }); e.fase = 'camina'; e.espera = 1.7 / v; }
        }
      } else if (e.enSuelo) { if (e.pisa) { e.pisa = false; sacudida = .3; JUEGO.audio.sonar('golpe'); for (const s of [-1, 1]) ataques.push({ tipo: 'onda', x: e.x + s * 30, y: SUELO, vx: s * 175 * v, r: 10 }); } e.fase = 'camina'; e.espera = 1.8 / v; }
    }
  };

  /* ---------- Disparar y restar fracciones ---------- */
  function disparar(boton) {
    const id = Object.keys(JUEGO.partida.inventario).find(k => JUEGO.partida.inventario[k] > 0 && JUEGO.datos.objetos[k]?.boton === boton);
    if (!id || h.espera > 0) return;
    if (h.chispas < 1) { h.sinChispas = .4; return; }
    const o = JUEGO.datos.objetos[id]; h.chispas--; h.espera = ESPERA; h.dispara = .16;
    balas.push({ x: h.x + h.mira * 18, y: h.y - 23, vx: h.mira * 430, ataque: F.leer(o.ataque), col: o.color, r: boton === 2 ? 9 : 6 }); JUEGO.audio.sonar('disparo' + boton);
  }
  function impacto(b) {
    const quita = b.ataque.n * partes / b.ataque.d, antes = { n: e.vida, d: partes }, ataque = { n: quita, d: partes };
    if (!Number.isInteger(quita)) console.warn('Este ataque no se puede restar con partes de este tamaño. Revisa datos/enemigos.js');
    e.golpe = .22; explotar(b.x, b.y, b.col, 7);
    if (quita > e.vida) {
      e.vida = Math.min(e.max, e.vida + 1); JUEGO.audio.sonar('pasarse'); cuenta = { t: 3, antes, ataque, seCura: true, ahora: { n: e.vida, d: partes } }; return;
    }
    e.vida -= quita; JUEGO.audio.sonar('golpe'); cuenta = { t: 2.6, antes, ataque, ahora: { n: e.vida, d: partes } };
    if (e.vida === 0) {
      explotar(e.x, e.y - 30, ficha.color, 26); ataques = []; sacudida = .25;
      if (ronda < ficha.vida.length - 1) { estado = 'cambio'; reloj = 1.6; e.vx = 0; e.tiembla = false; }
      else { estado = 'victoria'; reloj = 1.7; balas = []; JUEGO.audio.sonar('premio'); }
    }
  }
  function recibir(desde) {
    if (h.inmune > 0 || estado !== 'pelea') return;
    const p = JUEGO.partida; p.vida = Math.max(0, p.vida - ficha.dano); h.inmune = 1.5; h.empuje = .22; h.vx = (h.x < desde ? -1 : 1) * 190; h.vy = -190; h.enSuelo = false; sacudida = .2; JUEGO.audio.sonar('dolor');
    if (p.vida <= 0) { estado = 'derrota'; reloj = 1.3; }
  }

  function mover(o, dt, dejarCaer) {
    const y0 = o.y; o.x = L(o.x + o.vx * dt, 20, 620); if (o.vuela) return;
    o.vy += GRAVEDAD * dt; o.y += o.vy * dt; o.enSuelo = false;
    if (o === h && !dejarCaer && o.vy >= 0) for (const p of plataformas) if (y0 <= p.y + .5 && o.y >= p.y && o.x > p.x - 8 && o.x < p.x + p.w + 8) { o.y = p.y; o.vy = 0; o.enSuelo = true; }
    if (o.y >= SUELO) { o.y = SUELO; o.vy = 0; o.enSuelo = true; }
  }
  const tocan = (x, y, r, o, w, a) => Math.abs(x - o.x) < w / 2 + r && y + r > o.y - a && y - r < o.y;
  const cajaE = () => CAJAS[ficha.dibujo].map(v => v * 1.2 * ficha.tamano);

  /* ---------- Fondos ---------- */
  const degradado = (c, a, b) => { const g = c.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(-300, -1500, 1240, 1500 + SUELO + 40); };
  const piso = (c, a, b) => { c.fillStyle = b; c.fillRect(-300, SUELO, 1240, 1500); c.fillStyle = a; c.fillRect(-300, SUELO, 1240, 13); c.strokeStyle = C.linea; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-300, SUELO); c.lineTo(940, SUELO); c.stroke(); };
  const fondos = {
    bosque(c) {
      degradado(c, '#8fd0d6', '#d9efc0');
      for (let k = 0; k < 2; k++) for (let i = 0; i < 9 + k * 2; i++) { const x = i * (76 - k * 12) + D.azar(i, k) * 30 - 10, a = 90 + D.azar(i, k + 4) * 60; c.fillStyle = k ? '#6fae78' : '#a3d1a0'; c.fillRect(x - 5, SUELO - a, 10, a); c.beginPath(); c.arc(x, SUELO - a, 34 + D.azar(i, 8) * 16, 0, D.TAU); c.fill(); }
      piso(c, C.pasto, C.tronco);
    },
    ruinas(c) {
      degradado(c, '#f3b98a', '#fbe6b8'); c.fillStyle = '#e0a27e';
      for (let i = 0; i < 6; i++) { const x = 30 + i * 118, a = 80 + D.azar(i, 3) * 110; c.fillRect(x, SUELO - a, 30, a); c.fillRect(x - 7, SUELO - a - 10, 44, 12); }
      c.fillStyle = '#cf8c70'; for (let i = 0; i < 12; i++) c.fillRect(i * 58, SUELO - 24 - D.azar(i, 6) * 24, 52, 60); piso(c, C.camino, C.roca);
    },
    templo(c, t) {
      degradado(c, '#3b3160', '#6a5a8f'); for (let i = 0; i < 5; i++) { const x = 40 + i * 132; c.fillStyle = '#54477c'; c.fillRect(x, 40, 34, SUELO); c.fillStyle = '#7a6ba3'; c.fillRect(x - 8, 40, 50, 12); c.fillStyle = `rgba(255,224,122,${.12 + Math.sin(t * 6 + i) * .03})`; c.beginPath(); c.arc(x + 83, 130, 34, 0, D.TAU); c.fill(); D.elipse(c, x + 83, 134, 5, 9, '#ffb347', null); D.caja(c, x + 79, 143, 8, 18, 2, C.tronco, C.linea, 1.4); }
      piso(c, C.piso, C.roca3);
    }
  };

  return {
    hud: true,
    /* Para pruebas: mira el estado sin cambiarlo */
    espiar: () => ({ h, e, partes, ataques, balas, estado, ronda }),
    huir() { JUEGO.ir('isla', { enemigo: datos.id, resultado: 'huyo' }); },
    entrar(d) {
      datos = d; ficha = JUEGO.datos.enemigos[d.enemigo]; JUEGO.audio.musica('combate');
      h = { x: 110, y: SUELO, vx: 0, vy: 0, mira: 1, enSuelo: true, andar: 0, chispas: CHISPAS, recarga: 0, espera: 0, inmune: 0, empuje: 0, dispara: 0, sinChispas: 0 };
      e = { x: 500, y: SUELO, vx: 0, vy: 0, enSuelo: true, espera: 1, golpe: 0 }; if (ficha.conducta === 'vuela') { e.y = SUELO - 105; e.vuela = true; }
      plataformas = ficha.plataformas.map(([x, a, w]) => ({ x, y: SUELO - a, w }));
      balas = []; ataques = []; polvo = []; cuenta = null; sacudida = 0; cam = null; estado = 'inicio'; reloj = 1.1; empezarRonda(0);
      const doble = JUEGO.inventario.tiene('rayoDoble'); document.getElementById('tactil-doble').hidden = !doble;
      const T = JUEGO.datos.textos;
      if (!JUEGO.hecho('tutorial:combate')) { JUEGO.marcar('tutorial:combate'); JUEGO.ui.dialogo('¡A combatir!', JUEGO.entrada.tactil ? T.tutorialCombate : [...T.tutorialCombate, 'Muévete con las flechas, salta con Espacio y dispara con Z.']); }
      else if (doble && !JUEGO.hecho('tutorial:doble')) { JUEGO.marcar('tutorial:doble'); JUEGO.ui.dialogo('Rayo doble', JUEGO.entrada.tactil ? T.tutorialDoble : [...T.tutorialDoble, 'Z dispara el simple y X dispara el doble.']); }
    },
    actualizar(dt) {
      const E = JUEGO.entrada; reloj -= dt; sacudida -= dt; if (cuenta && (cuenta.t -= dt) <= 0) cuenta = null;
      for (const k of ['espera', 'inmune', 'empuje', 'dispara', 'sinChispas']) h[k] = Math.max(0, h[k] - dt); e.golpe = Math.max(0, e.golpe - dt);
      polvo = polvo.filter(p => { p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 600 * dt; p.g += dt * 6; return p.t > 0; });

      if (estado === 'derrota') { if (reloj <= 0) JUEGO.ir('isla', { enemigo: datos.id, resultado: 'perdio' }); return; }

      // Héroe
      if (h.empuje <= 0) { h.vx = (E.pulsada('der') - E.pulsada('izq')) * CORRER; if (h.vx) h.mira = Math.sign(h.vx); }
      h.andar = h.vx && h.enSuelo ? h.andar + dt : 0;
      if (E.tocada('saltar') && h.enSuelo) { h.vy = -SALTO; h.enSuelo = false; JUEGO.audio.sonar('salto'); }
      mover(h, dt, E.pulsada('abajo'));
      if (h.chispas < CHISPAS && (h.recarga += dt) >= RECARGA) { h.recarga = 0; h.chispas++; }

      if (estado === 'victoria') {
        if (reloj <= 0) {
          const texto = JUEGO.inventario.dar(datos.recompensa); JUEGO.marcar('enemigo:' + datos.id); estado = 'fin';
          JUEGO.ui.dialogo('¡Lo dejaste justo en 0!', [texto], () => JUEGO.ir('isla'));
        }
        return;
      }
      if (estado === 'inicio' && reloj <= 0) estado = 'pelea';
      if (estado === 'cambio' && reloj <= 0) { empezarRonda(ronda + 1); estado = 'pelea'; e.fase = 'camina'; e.espera = 1; }
      if (estado !== 'pelea') { if (!e.vuela) mover(e, dt); return; }

      if (E.tocada('ataque1')) disparar(1); else if (E.tocada('ataque2')) disparar(2);
      conductas[ficha.conducta](dt); mover(e, dt); if (e.vx) e.mira = Math.sign(e.vx);
      const [w, a] = cajaE();
      for (const b of balas) { b.x += b.vx * dt; if (b.x < -20 || b.x > 660) b.fuera = true; else if (estado === 'pelea' && tocan(b.x, b.y, b.r, e, w, a)) { b.fuera = true; impacto(b); } }
      balas = balas.filter(b => !b.fuera);
      if (tocan(h.x, h.y - 22, 9, e, w * .72, a * .8)) recibir(e.x);
      for (const q of ataques) {
        q.x += q.vx * dt; if (q.tipo === 'piedra') { q.vy += 620 * dt; q.y += q.vy * dt; if (q.y > SUELO - 6) { q.fuera = true; explotar(q.x, SUELO - 8, C.roca2, 7); } }
        if (q.x < -20 || q.x > 660) q.fuera = true; if (!q.fuera && tocan(q.x, q.y - (q.tipo === 'onda' ? 9 : 0), q.r * .75, h, 18, 42)) { q.fuera = true; recibir(q.x); }
      }
      ataques = ataques.filter(q => !q.fuera);
    },

    dibujar(c) {
      const t = JUEGO.tiempo; c.save();
      if (JUEGO.vertical) {
        // La cámara sigue a los dos: se acerca cuando están juntos y se aleja cuando se separan
        const v = L(Math.abs(h.x - e.x) + 125, 360, 640), x = L((h.x + e.x) / 2, v / 2, 640 - v / 2);
        cam = cam ? { v: cam.v + (v - cam.v) * .07, x: cam.x + (x - cam.x) * .1 } : { v, x };
        const z = JUEGO.ANCHO / cam.v; c.translate(JUEGO.ANCHO / 2, JUEGO.ALTO * .64); c.scale(z, z); c.translate(-L(cam.x, cam.v / 2, 640 - cam.v / 2), -SUELO);
      } else if (JUEGO.entrada.tactil) c.translate(0, -36);      // horizontal: sube el piso para que los botones no tapen nada if (sacudida > 0) c.translate(Math.sin(t * 80) * 4, Math.cos(t * 70) * 3);
      fondos[ficha.fondo](c, t);
      for (const p of plataformas) { D.caja(c, p.x, p.y, p.w, 13, 4, ficha.fondo === 'bosque' ? C.pasto : C.roca2, C.linea, 2); }
      const vivo = estado !== 'victoria' && estado !== 'fin';
      D.sombra(c, h.x, SUELO, 15);
      if (vivo) { D.sombra(c, e.x, SUELO, 20 * ficha.tamano); c.globalAlpha = e.golpe > 0 && Math.sin(t * 60) > 0 ? .4 : 1; D.enemigo(c, e.x + (e.tiembla ? Math.sin(t * 60) * 2.5 : 0), e.y, ficha, t, { mira: Math.sign(h.x - e.x) || -1, escala: 1.2, aplastar: e.enSuelo || e.vuela ? 0 : -.1 }); c.globalAlpha = 1; }
      if (!(h.inmune > 0 && estado === 'pelea' && Math.sin(t * 40) > .2)) D.persona(c, h.x, h.y, JUEGO.partida.heroe, h.mira > 0 ? 'der' : 'izq', h.enSuelo ? h.andar : .14, 1.45);
      if (h.dispara > 0) D.elipse(c, h.x + h.mira * 17, h.y - 22, 7, 7, '#fff4d9', C.linea, 1.4);
      for (const b of balas) { D.elipse(c, b.x - Math.sign(b.vx) * 9, b.y, b.r * 1.3, b.r * .55, b.col, null); D.poli(c, [[b.x - b.r, b.y], [b.x, b.y - b.r], [b.x + b.r * 1.3, b.y], [b.x, b.y + b.r]], b.col, C.linea, 1.8); }
      for (const q of ataques) q.tipo === 'piedra' ? D.elipse(c, q.x, q.y, q.r, q.r, C.roca2, C.linea, 2) : D.poli(c, [[q.x - 11, q.y], [q.x - 6, q.y - 15], [q.x, q.y - 9], [q.x + 6, q.y - 19], [q.x + 12, q.y]], '#ffc845', C.linea, 1.8);
      for (const p of polvo) { c.save(); c.translate(p.x, p.y); c.rotate(p.g); D.poli(c, [[-p.r, p.r], [p.r, p.r], [0, -p.r]], p.col, C.linea, 1.2); c.restore(); }
      c.restore(); marcador(c);
    }
  };

  function marcador(c) {
    c.save();
    D.corazones(c, 22, 22, JUEGO.partida);
    for (let i = 0; i < CHISPAS; i++) { const x = 19 + i * 17, y = 46, falta = h.sinChispas > 0 ? Math.sin(JUEGO.tiempo * 50) * 2 : 0; D.poli(c, [[x - 6 + falta, y], [x + falta, y - 8], [x + 6 + falta, y], [x + falta, y + 8]], i < h.chispas ? '#ffe07a' : 'rgba(43,33,64,.5)', C.linea, 1.6); }
    if (JUEGO.vertical) c.translate(JUEGO.ANCHO / 2 - 322, 66);      // en vertical la barra va debajo de los corazones
    // Vida del enemigo: una barra partida en partes iguales
    const w = 210, x0 = 206, y0 = 24, a = 20, n = e.max;
    D.texto(c, ficha.nombre + (ficha.vida.length > 1 ? `: ronda ${ronda + 1} de ${ficha.vida.length}` : ''), x0 + w / 2, 12, { tam: 11.5 });
    for (let i = 0; i < n; i++) D.caja(c, x0 + i * w / n, y0, w / n, a, 0, i < e.vida ? '#ff5d73' : '#fff4d9', C.linea, 2);
    D.fraccion(c, { n: e.vida, d: partes }, x0 + w + 22, y0 + a / 2, { tam: 16 });
    if (!cuenta) return c.restore();
    // La operación que se acaba de hacer
    const { antes, ataque, ahora, seCura } = cuenta, y = 84; c.globalAlpha = Math.min(1, cuenta.t * 2.5);
    D.caja(c, seCura ? 186 : 236, y - 26, seCura ? 250 : 150, 52, 10, '#fff4d9', C.linea, 2.2); const op = { tam: 16, color: C.linea, borde: null };
    if (seCura) { D.fraccion(c, ataque, 210, y, op); D.texto(c, 'es más que', 262, y, { ...op, tam: 12 }); D.fraccion(c, antes, 314, y, op); D.texto(c, '¡Te pasaste!', 382, y - 9, { ...op, tam: 12, color: '#c23350' }); D.texto(c, 'Se recupera', 382, y + 9, { ...op, tam: 12 }); }
    else { D.fraccion(c, antes, 260, y, op); D.texto(c, '−', 284, y, op); D.fraccion(c, ataque, 308, y, op); D.texto(c, '=', 333, y, op); ahora.n ? D.fraccion(c, ahora, 358, y, op) : D.texto(c, '0', 358, y, { ...op, tam: 20 }); }
    c.globalAlpha = 1; c.restore();
  }
})();
