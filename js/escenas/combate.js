/* COMBATE lateral: avanzar, retroceder, saltar y disparar fracciones.
   Regla: hay que dejar la vida del enemigo JUSTO en 0. Si te pasas, recupera una parte.
   Las fichas de los enemigos están en datos/enemigos.js */
JUEGO.escenas.combate = (() => {
  const D = JUEGO.dibujo, F = JUEGO.frac, C = JUEGO.color, L = JUEGO.limitar;
  const SUELO = 296, GRAVEDAD = 1100, CORRER = 175, SALTO = 445;
  const RECARGA = 0.95, ESPERA = 0.34;           // disparos disponibles y su recarga
  const CAJAS = { gota: [36, 34], murcielago: [40, 32], erizo: [50, 32], golem: [54, 90], mancha: [38, 32], marco: [38, 38], pincel: [26, 56], borron: [80, 74], muneco: [32, 52], copo: [38, 38], sombra: [32, 44], eclipse: [72, 78], hongo: [36, 36], polilla: [38, 34], pesa: [42, 44], desnivel: [66, 88] };
  let datos, ficha, h, e, balas, ataques, polvo, estado, reloj, plataformas, cuenta, sacudida, ronda, partes, cam, dif;

  const maxChispas = () => 4 + (JUEGO.partida.chispas || 0);          // disparos disponibles
  const llenar = () => ficha.meta === 'llenar';                     // isla 3: se completa hasta 1 en vez de vaciar
  /* Cuánto vale cada rayo con este enemigo. Con el cristal de partes, siempre es 1 o 2 de sus partes. */
  function valorRayo(boton) {
    if (comparar()) return F.leer(e.par[boton - 1]);
    const o = Object.entries(JUEGO.datos.objetos).find(([, q]) => q.boton === boton)[1], a = F.leer(o.ataque);
    return JUEGO.inventario.tiene('cristalPartes') || !Number.isInteger(a.n * partes / a.d) ? { n: boton, d: partes } : a;
  }
  const comparar = () => ficha.meta === 'comparar';                 // isla 4: se dispara la fracción que piden
  function etiquetas() { for (const b of [1, 2]) document.querySelector(`#tactil [data-accion='ataque${b}']`).replaceChildren(JUEGO.fraccionHTML(F.escribir(valorRayo(b)))); }
  function nuevoPar() { const antes = String(e.par); do e.par = JUEGO.generador.parDistinto(ficha.pares); while (String(e.par) === antes); etiquetas(); }
  const azar = (a, b) => a + Math.random() * (b - a);
  function explotar(x, y, col, n = 14) { for (let i = 0; i < n; i++) polvo.push({ x, y, vx: azar(-170, 170), vy: azar(-260, 30), t: azar(.4, .9), col, g: azar(0, 6), r: azar(4, 9) }); }
  function empezarRonda(n) { ronda = n; e.escudo = 0; if (n) ficha.velocidad *= 1.08;
    const v = F.leer(ficha.vida[n]); partes = v.d; e.max = Math.max(v.n, v.d); e.vida = llenar() ? e.max - v.n : v.n;      // e.vida: lo que falta quitar (o llenar)
    e.orden = Array.from({ length: Math.max(v.n, v.d) }, (_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);      // qué partes se ven pintadas
    comparar() ? nuevoPar() : etiquetas();
  }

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
        if (e.espera <= 0) { e.fase = 'pica'; e.espera = 1.1 / ficha.velocidad; e.dura = e.espera; e.desde = e.y;
          // Cae cerca del héroe, pero nunca encima de quien está arrinconado contra la pared
          e.vx = L((L(h.x, 62, 578) - e.x) / e.dura, -260, 260); }
      } else if (e.fase === 'pica') {
        const k = 1 - e.espera / e.dura; e.y = e.desde + Math.sin(L(k, 0, 1) * Math.PI / 2) * (SUELO - 2 - e.desde);
        if (e.espera <= 0) { e.fase = 'cansado'; e.espera = 1.5; e.vx = 0; }       // se cansa en el suelo: es el momento de dispararle
      } else if (e.espera <= 0) { e.fase = 'flota'; e.espera = 1.5 / ficha.velocidad; e.despega = .7; e.vx = (e.x < 320 ? 1 : -1) * 70; }
    },
    embiste(dt) {
      e.fase = e.fase || 'camina'; e.espera -= dt;
      if (e.fase === 'camina') { e.vx = Math.sign(h.x - e.x) * 45 * ficha.velocidad; if (e.espera <= 0) { e.fase = 'avisa'; e.espera = .7; } }
      else if (e.fase === 'avisa') { e.vx = 0; e.tiembla = true; if (e.espera <= 0) { e.fase = 'corre'; e.espera = 1.5; e.tiembla = false; e.vx = Math.sign(h.x - e.x || 1) * 280 * ficha.velocidad; } }
      else if (e.fase === 'corre') { if (e.x < 34 || e.x > 606 || e.espera <= 0) { e.fase = 'descansa'; e.espera = 1.3; e.vx = 0; } }
      else if (e.espera <= 0) { e.fase = 'camina'; e.espera = 1.2; }
    },
    /* Se desvanece y aparece en otro lugar. Solo se le puede dar cuando se ve. */
    aparece(dt) {
      e.vuela = true; e.fase = e.fase || 'flota'; e.espera -= dt; e.vx = 0;
      if (e.fase === 'flota') { e.y += Math.sin(JUEGO.tiempo * 4) * 10 * dt; if (e.espera <= 0) { e.fase = 'desvanece'; e.espera = .5; } }
      else if (e.fase === 'desvanece') {
        if (e.espera <= 0) {
          const lados = [80, 200, 320, 440, 560].filter(x => Math.abs(x - h.x) > 130); e.x = lados[Math.floor(Math.random() * lados.length)];
          e.y = SUELO - (Math.random() < .6 ? 6 : 66); e.fase = 'asoma'; e.espera = .6; e.tiro = Math.max(.6, ficha.dispara * .8);
        }
      } else if (e.espera <= 0) { e.fase = 'flota'; e.espera = 2.6 / ficha.velocidad; }
    },
    /* Muñecos: guardan distancia, lanzan dos bolas y descansan */
    lanza(dt) {
      e.fase = e.fase || 'camina'; e.espera -= dt; const v = ficha.velocidad, d = h.x - e.x;
      if (e.fase === 'camina') { e.vx = Math.abs(d) < 170 && e.x > 50 && e.x < 590 ? -Math.sign(d) * 85 * v : Math.sign(d) * 40 * v; if (e.espera <= 0) { e.fase = 'avisa'; e.espera = .55; } }
      else if (e.fase === 'avisa') {
        e.vx = 0; e.tiembla = true;
        if (e.espera <= 0) { e.tiembla = false; for (const k of [1, .55]) ataques.push({ tipo: 'bola', x: e.x, y: e.y - 48 * ficha.tamano, vx: L(d * k, -330, 330), vy: k === 1 ? -250 : -330, r: 10, peso: 620 }); e.fase = 'descansa'; e.espera = 1.5; }
      } else if (e.espera <= 0) { e.fase = 'camina'; e.espera = 1.5 / v; }
    },
    /* Jefe de la isla 4: golpea el piso con sus platos, lanza pesas o cruza la arena */
    balanza(dt) {
      e.fase = e.fase || 'camina'; e.espera -= dt; const v = ficha.velocidad;
      if (e.fase === 'camina') { e.vx = Math.sign(h.x - e.x) * 34 * v; if (e.espera <= 0) { e.fase = 'avisa'; e.espera = .7; e.turno = (e.turno || 0) + 1; } }
      else if (e.fase === 'avisa') {
        e.vx = 0; e.tiembla = true;
        if (e.espera <= 0) {
          e.tiembla = false; const q = e.turno % 3;
          if (q === 1) { sacudida = .3; JUEGO.audio.sonar('golpe'); for (const s of [-1, 1]) ataques.push({ tipo: 'onda', x: e.x + s * 44, y: SUELO, vx: s * 165 * v, r: 10 }); e.fase = 'descansa'; e.espera = 1.6; }
          else if (q === 2) { for (const k of [1, .6, .25]) ataques.push({ tipo: 'piedra', x: e.x, y: e.y - 100, vx: L((h.x - e.x) * k, -300, 300), vy: -200 - (1 - k) * 160, r: 11 }); e.fase = 'camina'; e.espera = 2.4 / v; }
          else { e.fase = 'corre'; e.espera = 1.7; e.vx = Math.sign(h.x - e.x || 1) * 230 * v; }
        }
      } else if (e.fase === 'corre') { if (e.x < 60 || e.x > 580 || e.espera <= 0) { e.vx = 0; e.fase = 'descansa'; e.espera = 1.9; } }
      else if (e.espera <= 0) { e.fase = 'camina'; e.espera = 1.6 / v; }
    },
    /* Jefe de la isla 3: lanza lunas que van y vuelven, y luego cae sobre el héroe */
    eclipse(dt) {
      e.vuela = true; e.fase = e.fase || 'flota'; e.espera -= dt; const v = ficha.velocidad;
      if (e.fase === 'flota') {
        e.vx = L(e.vx + Math.sign((h.x < 320 ? 470 : 170) - e.x) * 160 * dt, -90, 90); e.y += (SUELO - 52 + Math.sin(JUEGO.tiempo * 2.4) * 10 - e.y) * dt * 3;
        if (e.espera <= 0) { e.turno = (e.turno || 0) + 1; e.vx = 0; e.fase = 'avisa'; e.espera = .6; }
      } else if (e.fase === 'avisa') {
        e.tiembla = true; e.vx = 0;
        if (e.espera <= 0) {
          e.tiembla = false;
          if (e.turno % 2) { const s = Math.sign(h.x - e.x) || 1; for (let i = 0; i < (ronda > 1 ? 2 : 1); i++) ataques.push({ tipo: 'luna', x: e.x, y: SUELO - 20 - i * 58, vx: s * 330, frena: -s * 250 * v, vy: 0, r: 12, peso: 0 }); e.fase = 'flota'; e.espera = 2.5 / v; }
          else { e.fase = 'pica'; e.espera = e.dura = 1 / v; e.desde = e.y; e.vx = L((L(h.x, 70, 570) - e.x) / e.dura, -300, 300); }
        }
      } else if (e.fase === 'pica') {
        const k = 1 - e.espera / e.dura; e.y = e.desde + Math.sin(L(k, 0, 1) * Math.PI / 2) * (SUELO - 2 - e.desde);
        if (e.espera <= 0) { sacudida = .25; JUEGO.audio.sonar('golpe'); e.fase = 'cansado'; e.espera = 2.2; e.vx = 0; }
      } else if (e.espera <= 0) { e.fase = 'flota'; e.espera = 1.6 / v; e.despega = .8; }
    },
    /* Jefe de la isla 2: salta sobre el héroe o hace llover tinta */
    borron(dt) {
      e.fase = e.fase || 'camina'; e.espera -= dt; const v = ficha.velocidad;
      if (e.fase === 'camina') { e.vx = Math.sign(h.x - e.x) * 45 * v; if (e.espera <= 0) { e.fase = 'avisa'; e.espera = .6; e.turno = (e.turno || 0) + 1; } }
      else if (e.fase === 'avisa') {
        e.vx = 0; e.tiembla = true;
        if (e.espera <= 0) {
          e.tiembla = false;
          if (e.turno % 2) { e.vy = -560; e.vx = L((h.x - e.x) / 1.02, -300, 300); e.enSuelo = false; e.fase = 'cae'; }
          else {
            const n = 3 + Math.min(1, ronda >> 1), base = azar(0, 60);
            for (let i = 0; i < n; i++) ataques.push({ tipo: 'lluvia', x: L(i === 0 ? h.x : base + 60 + (i - .5) * 560 / n, 30, 610), y: SUELO - 250, vx: 0, vy: 0, r: 10, peso: 620, falta: .7 + i * .28 });
            e.fase = 'camina'; e.espera = 2.3 / v;
          }
        }
      } else if (e.fase === 'cae') {
        if (e.enSuelo) { e.vx = 0; sacudida = .3; JUEGO.audio.sonar('golpe'); for (const s of [-1, 1]) ataques.push({ tipo: 'onda', x: e.x + s * 45, y: SUELO, vx: s * 150 * v, r: 10 }); e.fase = 'descansa'; e.espera = 1.7; }
      } else if (e.espera <= 0) { e.fase = 'camina'; e.espera = 1.2 / v; }
    },
    golem(dt) {
      e.fase = e.fase || 'camina'; e.espera -= dt; const v = ficha.velocidad;
      if (e.fase === 'camina') { e.vx = Math.sign(h.x - e.x) * 38 * v; if (e.espera <= 0) { e.fase = 'avisa'; e.espera = .6; e.turno = (e.turno || 0) + 1; } }
      else if (e.fase === 'avisa') {
        e.vx = 0; e.tiembla = true;
        if (e.espera <= 0) {
          e.tiembla = false;
          if (e.turno % 2) { e.vy = -300; e.enSuelo = false; e.pisa = true; e.fase = 'cae'; e.espera = 3; }
          else { const d = h.x - e.x; ataques.push({ tipo: 'piedra', x: e.x, y: e.y - 95, vx: L(d * .95, -300, 300), vy: -230, r: 11 }); if (ronda) ataques.push({ tipo: 'piedra', x: e.x, y: e.y - 95, vx: L(d * .5, -200, 200), vy: -320, r: 11 }); e.fase = 'camina'; e.espera = 1.15 / v; }
        }
      } else if (e.enSuelo) { if (e.pisa) { e.pisa = false; sacudida = .3; JUEGO.audio.sonar('golpe'); for (const s of [-1, 1]) ataques.push({ tipo: 'onda', x: e.x + s * 30, y: SUELO, vx: s * 175 * v, r: 10 }); } e.fase = 'camina'; e.espera = 1.2 / v; }
    }
  };

  /* Proyectiles de los enemigos. Medio segundo antes se ve una bolita que crece. */
  function apuntar(dt) {
    if (!ficha.dispara || ['pica', 'corre', 'avisa', 'cansado', 'descansa', 'desvanece', 'asoma'].includes(e.fase)) return;
    if ((e.tiro -= dt) > 0) return;
    e.tiro = ficha.dispara; JUEGO.audio.sonar('salto');
    const dx = h.x - e.x, y = e.y - 30 * ficha.tamano;
    if (ficha.tiro === 'recto') { const dy = h.y - 22 - y, k = 210 * ficha.velocidad / (Math.hypot(dx, dy) || 1); ataques.push({ tipo: 'bola', x: e.x, y, vx: dx * k, vy: dy * k, r: 9, peso: 0 }); }
    else ataques.push({ tipo: 'bola', x: e.x, y, vx: L(dx, -300, 300), vy: -270, r: 9, peso: 620 });
  }

  /* ---------- Disparar y restar fracciones ---------- */
  function disparar(boton) {
    const id = Object.keys(JUEGO.partida.inventario).find(k => JUEGO.partida.inventario[k] > 0 && JUEGO.datos.objetos[k]?.boton === boton);
    if (!id || h.espera > 0) return;                                 // sin ese rayo, o muy seguido
    if (h.chispas < 1) { h.sinChispas = .4; return; }
    const o = JUEGO.datos.objetos[id]; h.chispas--; h.espera = ESPERA; h.dispara = .16;
    balas.push({ x: h.x + h.mira * 18, y: h.y - 23, vx: h.mira * 430, boton, par: e.par, col: o.color, r: boton === 2 ? 9 : 6 }); JUEGO.audio.sonar('disparo' + boton);
  }
  /* Quita (o agrega) la fracción del rayo. Devuelve false si se pasó. */
  function restar(b) {
    const rayo = valorRayo(b.boton), quita = rayo.n * partes / rayo.d,       // se calcula al llegar: el enemigo pudo cambiar de partes
      ataque = { n: quita, d: partes }, falta = { n: e.vida, d: partes };
    const seVe = () => ({ n: llenar() ? e.max - e.vida : e.vida, d: partes }), antes = seVe();
    if (e.escudo > 0) {
      explotar(b.x, b.y, '#a5e8ef', 5); JUEGO.audio.sonar('paso');
      if (!JUEGO.hecho('tutorial:escudo')) { JUEGO.marcar('tutorial:escudo'); JUEGO.ui.aviso(JUEGO.datos.textos.escudo); }
      return;
    }
    e.golpe = .22; e.escudo = dif.escudo; explotar(b.x, b.y, b.col, 7);
    if (quita > e.vida) {
      e.vida = Math.min(e.max, e.vida + 1); JUEGO.audio.sonar('pasarse'); cuenta = { t: 3, antes: falta, ataque, seCura: true }; return false;
    }
    e.vida -= quita; JUEGO.audio.sonar('golpe'); cuenta = { t: 2.6, antes, ataque, ahora: seVe() };
    return true;
  }
  function impacto(b) {
    if (comparar()) {
      if (b.par !== e.par) return;                                   // ese rayo era de la pregunta anterior
      const [x, y] = e.par.map(F.leer), mio = b.boton === 1 ? x : y, otro = b.boton === 1 ? y : x;
      const bien = (F.valor(mio) > F.valor(otro)) === (ficha.regla[ronda] === 'mayor');
      e.escudo = Math.max(e.escudo, .5); cuenta = { t: 3.2, comparo: { x, y, bien } }; e.vida = bien ? e.vida - 1 : Math.min(e.max, e.vida + 1); JUEGO.audio.sonar(bien ? 'golpe' : 'pasarse'); nuevoPar();
      if (!bien) return;
    } else if (!restar(b)) return;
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
  const mareado = () => ['cansado', 'descansa'].includes(e.fase);
  const invisible = () => e.fase === 'desvanece' || e.fase === 'asoma';
  const inofensivo = () => mareado() || invisible() || e.despega > 0;      // mientras descansa o vuelve a subir, tocarlo no hace daño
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
    jardin(c) {
      degradado(c, '#ffd3c4', '#fff3d6');
      [['#f2a7a0', 70, 0], ['#e9886f', 40, 60]].forEach(([k, a, m]) => { c.fillStyle = k; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(i * 150 - 30 + m, SUELO + 20, 120, a + 40 + D.azar(i, a) * 30, 0, Math.PI, D.TAU); c.fill(); } });
      for (let i = 0; i < 7; i++) { const x = 30 + i * 98, y = SUELO - 46 - D.azar(i, 2) * 26; c.fillStyle = '#7a5470'; c.fillRect(x - 2, y, 4, SUELO - y); c.fillStyle = C.joya[(i * 3) % 8]; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(x + Math.cos(k * D.TAU / 5) * 9, y + Math.sin(k * D.TAU / 5) * 9, 7, 0, D.TAU); c.fill(); } c.fillStyle = '#fff4d9'; c.beginPath(); c.arc(x, y, 6, 0, D.TAU); c.fill(); }
      piso(c, C.pasto, C.tronco);
    },
    nieve(c, t) {
      degradado(c, '#8fb8dc', '#e9f3fb');
      for (let i = 0; i < 5; i++) { const x = i * 170 - 40, a = 120 + D.azar(i, 2) * 70; c.fillStyle = '#b6cbe2'; c.beginPath(); c.moveTo(x - 110, SUELO); c.lineTo(x + 20, SUELO - a); c.lineTo(x + 150, SUELO); c.fill(); c.fillStyle = '#f4f9ff'; c.beginPath(); c.moveTo(x - 22, SUELO - a * .68); c.lineTo(x + 20, SUELO - a); c.lineTo(x + 62, SUELO - a * .68); c.lineTo(x + 34, SUELO - a * .75); c.lineTo(x + 16, SUELO - a * .64); c.fill(); }
      for (let i = 0; i < 9; i++) { const x = i * 80 + D.azar(i, 5) * 30, a = 56 + D.azar(i, 7) * 34; c.fillStyle = '#6f9fb0'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x - 24 + k * 6, SUELO - k * a * .28); c.lineTo(x, SUELO - a * .5 - k * a * .25); c.lineTo(x + 24 - k * 6, SUELO - k * a * .28); c.fill(); } }
      c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) { const y = (D.azar(i, 3) * 700 + t * (26 + D.azar(i, 4) * 26)) % 700 - 400; c.beginPath(); c.arc(D.azar(i, 1) * 640 + Math.sin(t + i) * 10, y, 1.8, 0, D.TAU); c.fill(); }
      piso(c, '#f4f9ff', '#93aac9');
    },
    cueva(c, t) {
      degradado(c, '#1f1c3d', '#4a4a80'); c.fillStyle = '#2f2c58';
      for (let i = 0; i < 12; i++) { const x = i * 58 + D.azar(i, 1) * 20, a = 40 + D.azar(i, 2) * 70; c.beginPath(); c.moveTo(x - 22, -10); c.lineTo(x, a); c.lineTo(x + 22, -10); c.fill(); } if (JUEGO.vertical) c.fillRect(-300, -1500, 1240, 1492);
      for (let i = 0; i < 8; i++) { const x = 40 + i * 82, a = 24 + D.azar(i, 6) * 40; c.fillStyle = ['#4cc9f0', '#7a6fd0', '#33bfa6'][i % 3]; c.globalAlpha = .55 + Math.sin(t * 2 + i) * .15; for (const k of [-9, 0, 9]) { c.beginPath(); c.moveTo(x + k - 5, SUELO); c.lineTo(x + k * 1.6, SUELO - a + Math.abs(k) * 1.6); c.lineTo(x + k + 5, SUELO); c.fill(); } c.globalAlpha = 1; }
      piso(c, '#8d97b8', '#3b3f6b');
    },
    hongos(c) {
      degradado(c, '#5c4a94', '#f0b7c4');
      for (let k = 0; k < 2; k++) for (let i = 0; i < 7; i++) { const x = i * 104 - 20 + k * 50 + D.azar(i, k) * 24, a = (k ? 70 : 130) + D.azar(i, k + 3) * 50, w = k ? 40 : 58; c.fillStyle = k ? '#b98fc4' : '#8f73b5'; c.fillRect(x - 7, SUELO - a, 14, a); c.beginPath(); c.moveTo(x - w, SUELO - a + 8); c.bezierCurveTo(x - w * .9, SUELO - a - w, x + w * .9, SUELO - a - w, x + w, SUELO - a + 8); c.quadraticCurveTo(x, SUELO - a + 20, x - w, SUELO - a + 8); c.fill(); c.fillStyle = 'rgba(255,244,217,.35)'; for (const [m, n, r] of [[-.4, -.3, 6], [.15, -.52, 7], [.5, -.18, 5]]) { c.beginPath(); c.arc(x + w * m, SUELO - a + w * n, r, 0, D.TAU); c.fill(); } }
      piso(c, C.pasto, '#8a5f8f');
    },
    torre(c, t) {
      degradado(c, '#4a2f55', '#b06a5c');
      for (let i = 0; i < 5; i++) { const x = 60 + i * 130, y = 120 + (i % 2) * 40, r = 38 + (i % 3) * 10; c.save(); c.translate(x, y); c.rotate(t * (i % 2 ? .3 : -.3)); c.fillStyle = 'rgba(255,200,69,.28)'; for (let k = 0; k < 8; k++) { c.rotate(D.TAU / 8); c.fillRect(-6, -r - 8, 12, 14); } c.beginPath(); c.arc(0, 0, r, 0, D.TAU); c.arc(0, 0, r * .45, 0, D.TAU, true); c.fill(); c.restore(); }
      c.fillStyle = 'rgba(43,33,64,.35)'; for (let i = 0; i < 12; i++) c.fillRect(i * 58 + (i % 2) * 6, SUELO - 40, 50, 18); for (let i = 0; i < 12; i++) c.fillRect(i * 58 - 24, SUELO - 19, 50, 18);
      piso(c, C.piso, C.roca3);
    },
    galeria(c) {
      degradado(c, '#6b5a9c', '#a796c9'); c.fillStyle = '#54447f'; c.fillRect(-300, SUELO - 34, 1240, 34);
      for (let i = 0; i < 5; i++) { const x = 26 + i * 126, y = 92 + (i % 2) * 22; c.fillStyle = '#dcae3f'; c.fillRect(x, y, 84, 74); c.fillStyle = '#d9d3e2'; c.fillRect(x + 7, y + 7, 70, 60); c.globalAlpha = .55; if (i % 2) for (let k = 0; k < 3; k++) { c.fillStyle = C.joya[(i + k * 2) % 8]; c.fillRect(x + 7 + k * 23.3, y + 7, 23.3, 60); } else { c.fillStyle = C.joya[i + 2]; c.beginPath(); c.moveTo(x + 42, y + 37); c.arc(x + 42, y + 37, 24, 0, Math.PI * 1.5); c.fill(); } c.globalAlpha = 1; }
      piso(c, C.piso, C.roca3);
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
      datos = d; dif = JUEGO.datos.dificultad[JUEGO.dificultad()];
      const base = JUEGO.datos.enemigos[d.enemigo]; ficha = { ...base, velocidad: base.velocidad * dif.velocidad, dispara: (base.dispara || 0) * dif.disparos, vida: base.jefe ? base.vida : base.vida.slice(0, dif.rondas) };
      JUEGO.audio.musica('combate');
      h = { x: 110, y: SUELO, vx: 0, vy: 0, mira: 1, enSuelo: true, andar: 0, chispas: maxChispas(), recarga: 0, espera: 0, inmune: 0, empuje: 0, dispara: 0, sinChispas: 0 };
      e = { x: 500, y: SUELO, vx: 0, vy: 0, enSuelo: true, espera: 1, golpe: 0, escudo: 0, tiro: ficha.dispara }; if (ficha.conducta === 'vuela') { e.y = SUELO - 105; e.vuela = true; }
      plataformas = ficha.plataformas.map(([x, a, w]) => ({ x, y: SUELO - a, w }));
      balas = []; ataques = []; polvo = []; cuenta = null; sacudida = 0; cam = null; estado = 'inicio'; reloj = 1.1; empezarRonda(0);
      const doble = JUEGO.inventario.tiene('rayoDoble'); document.getElementById('tactil-doble').hidden = !doble;
      const T = JUEGO.datos.textos;
      if (!JUEGO.hecho('tutorial:combate')) { JUEGO.marcar('tutorial:combate'); JUEGO.ui.dialogo('¡A combatir!', JUEGO.entrada.tactil ? T.tutorialCombate : [...T.tutorialCombate, 'Muévete con las flechas, salta con Espacio y dispara con Z.']); }
      else if (comparar() && !JUEGO.hecho('tutorial:comparar')) { JUEGO.marcar('tutorial:comparar'); JUEGO.ui.dialogo('Duelo de comparación', T.tutorialComparar); }
      else if (llenar() && !JUEGO.hecho('tutorial:llenar')) { JUEGO.marcar('tutorial:llenar'); JUEGO.ui.dialogo('Le faltan partes', T.tutorialLlenar); }
      else if (partes !== 4 && !comparar() && !JUEGO.hecho('tutorial:cristal')) { JUEGO.marcar('tutorial:cristal'); JUEGO.ui.dialogo('Cristal de partes', T.tutorialCristal); }
      else if (ficha.vidaComo && !JUEGO.hecho('tutorial:lectura')) { JUEGO.marcar('tutorial:lectura'); JUEGO.ui.dialogo('Sin números', T.tutorialLectura); }
      else if (doble && !JUEGO.hecho('tutorial:doble')) { JUEGO.marcar('tutorial:doble'); JUEGO.ui.dialogo('Rayo doble', JUEGO.entrada.tactil ? T.tutorialDoble : [...T.tutorialDoble, 'Z dispara el simple y X dispara el doble.']); }
    },
    actualizar(dt) {
      const E = JUEGO.entrada; reloj -= dt; sacudida -= dt; if (cuenta && (cuenta.t -= dt) <= 0) cuenta = null;
      for (const k of ['espera', 'inmune', 'empuje', 'dispara', 'sinChispas']) h[k] = Math.max(0, h[k] - dt); e.golpe = Math.max(0, e.golpe - dt); e.escudo = Math.max(0, e.escudo - dt); e.despega = Math.max(0, (e.despega || 0) - dt);
      polvo = polvo.filter(p => { p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 600 * dt; p.g += dt * 6; return p.t > 0; });

      if (estado === 'derrota') { if (reloj <= 0) JUEGO.ir('isla', { enemigo: datos.id, resultado: 'perdio' }); return; }

      // Héroe
      if (h.empuje <= 0) { h.vx = (E.pulsada('der') - E.pulsada('izq')) * CORRER; if (h.vx) h.mira = Math.sign(h.vx); }
      h.andar = h.vx && h.enSuelo ? h.andar + dt : 0;
      if (E.tocada('saltar') && h.enSuelo) { h.vy = -SALTO; h.enSuelo = false; JUEGO.audio.sonar('salto'); }
      mover(h, dt, E.pulsada('abajo'));
      if (h.chispas < maxChispas() && (h.recarga += dt) >= RECARGA) { h.recarga = 0; h.chispas++; }

      if (estado === 'victoria') {
        if (reloj <= 0) {
          const texto = JUEGO.inventario.dar(datos.recompensa); JUEGO.marcar('enemigo:' + datos.id); estado = 'fin';
          JUEGO.ui.dialogo(comparar() ? '¡Comparaste muy bien!' : llenar() ? '¡Lo completaste: ya es 1!' : '¡Lo dejaste justo en 0!', [texto], () => JUEGO.ir('isla'));
        }
        return;
      }
      if (estado === 'inicio' && reloj <= 0) estado = 'pelea';
      if (estado === 'cambio' && reloj <= 0) { balas = []; empezarRonda(ronda + 1); estado = 'pelea'; e.fase = 'camina'; e.espera = 1; }
      if (estado !== 'pelea') { if (!e.vuela) mover(e, dt); return; }

      if (E.tocada('ataque1')) disparar(1); else if (E.tocada('ataque2')) disparar(2);
      conductas[ficha.conducta](dt); apuntar(dt); mover(e, dt); if (e.vx) e.mira = Math.sign(e.vx);
      const [w, a] = cajaE();
      for (const b of balas) { b.x += b.vx * dt; if (b.x < -20 || b.x > 660) b.fuera = true; else if (estado === 'pelea' && !invisible() && tocan(b.x, b.y, b.r, e, w, a)) { b.fuera = true; impacto(b); } }
      balas = balas.filter(b => !b.fuera);
      if (!inofensivo() && tocan(h.x, h.y - 22, 9, e, w * .72, a * .8)) recibir(e.x);
      for (const q of ataques) {
        if (q.falta > 0) { q.falta -= dt; continue; }          // la lluvia espera: se ve su sombra en el suelo
        if (q.frena) q.vx += q.frena * dt; q.x += q.vx * dt; if (q.tipo !== 'onda') { q.vy += (q.peso ?? 620) * dt; q.y += q.vy * dt; if (q.y > SUELO - 6) { q.fuera = true; explotar(q.x, SUELO - 8, C.roca2, 7); } }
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
      if (vivo) { D.sombra(c, e.x, SUELO, 20 * ficha.tamano); c.globalAlpha = e.fase === 'desvanece' ? L(e.espera * 2, .06, 1) : e.fase === 'asoma' ? L(.6 - e.espera, .06, .55) : e.golpe > 0 && Math.sin(t * 60) > 0 ? .4 : 1; D.enemigo(c, e.x + (e.tiembla ? Math.sin(t * 60) * 2.5 : 0), e.y, ficha, t, { mira: Math.sign(h.x - e.x) || -1, escala: 1.2, aplastar: e.enSuelo || e.vuela ? 0 : -.1 }); c.globalAlpha = 1; dibujarAvisos(c, t); }
      if (!(h.inmune > 0 && estado === 'pelea' && Math.sin(t * 40) > .2)) D.persona(c, h.x, h.y, JUEGO.partida.heroe, h.mira > 0 ? 'der' : 'izq', h.enSuelo ? h.andar : .14, 1.45);
      if (h.dispara > 0) D.elipse(c, h.x + h.mira * 17, h.y - 22, 7, 7, '#fff4d9', C.linea, 1.4);
      for (const b of balas) { D.elipse(c, b.x - Math.sign(b.vx) * 9, b.y, b.r * 1.3, b.r * .55, b.col, null); D.poli(c, [[b.x - b.r, b.y], [b.x, b.y - b.r], [b.x + b.r * 1.3, b.y], [b.x, b.y + b.r]], b.col, C.linea, 1.8); }
      for (const q of ataques) if (q.tipo === 'lluvia') D.elipse(c, q.x, SUELO + 4, 15 * L(1 - Math.max(0, q.falta) * .6, .1, 1), 4, 'rgba(61,47,99,.55)', C.linea, 1.2);
      for (const q of ataques) if (q.tipo === 'luna') { c.save(); c.translate(q.x, q.y); c.rotate(t * 9); D.elipse(c, 0, 0, q.r, q.r, '#46507a', C.linea, 1.8); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, q.r, 0, Math.PI * 1.3); c.closePath(); D.forma(c, ficha.color, C.linea, 1.6); c.restore(); }
      for (const q of ataques) if (!(q.falta > 0) && q.tipo !== 'luna') q.tipo !== 'onda' ? D.elipse(c, q.x, q.y, q.r, q.r, q.tipo === 'bola' || q.tipo === 'lluvia' ? ficha.color : C.roca2, C.linea, 2) : D.poli(c, [[q.x - 11, q.y], [q.x - 6, q.y - 15], [q.x, q.y - 9], [q.x + 6, q.y - 19], [q.x + 12, q.y]], '#ffc845', C.linea, 1.8);
      for (const p of polvo) { c.save(); c.translate(p.x, p.y); c.rotate(p.g); D.poli(c, [[-p.r, p.r], [p.r, p.r], [0, -p.r]], p.col, C.linea, 1.2); c.restore(); }
      c.restore(); marcador(c);
    }
  };

  /* Escudo después de un golpe y bolita que avisa que va a disparar */
  function dibujarAvisos(c, t) {
    if (estado !== 'pelea') return;
    const [w, a] = cajaE(), y = e.y - a / 2;
    if (e.escudo > 0) { c.globalAlpha = Math.min(1, e.escudo * 5); D.elipse(c, e.x, y, w * .78, a * .74, 'rgba(120,215,232,.5)', C.linea, 4.5); D.elipse(c, e.x, y, w * .78, a * .74, null, '#a5f0fa', 2.4); c.globalAlpha = 1; }
    if (mareado()) for (let i = 0; i < 3; i++) { const g = t * 4 + i * 2.1, x = e.x + Math.cos(g) * 20, q = e.y - a - 8 + Math.sin(g) * 5; D.poli(c, [[x, q - 6], [x + 5, q], [x, q + 6], [x - 5, q]], '#ffe07a', C.linea, 1.4); }
    if (ficha.dispara && !mareado() && e.tiro < .5) { const r = 9 * (1 - Math.max(0, e.tiro) / .5); D.elipse(c, e.x + Math.sign(h.x - e.x) * w * .5, e.y - 30 * ficha.tamano, r, r, ficha.color, C.linea, 2); }
  }

  /* Isla 4: aciertos que faltan, lo que piden y las dos fracciones */
  function preguntaComparar(c, x) {
    for (let i = 0; i < e.max; i++) D.caja(c, x - e.max * 11 + i * 22, 22, 22, 10, 0, i < e.vida ? '#ff5d73' : '#fff4d9', C.linea, 1.8);
    if (estado !== 'pelea' && estado !== 'inicio' && !cuenta) return c.restore();
    const mayor = ficha.regla[ronda] === 'mayor';
    D.caja(c, x - 112, 40, 224, 48, 12, '#fff4d9', C.linea, 2.2); D.texto(c, 'Dispara la', x, 55, { tam: 11, color: C.linea, borde: null }); D.texto(c, mayor ? 'MAYOR' : 'MENOR', x, 72, { tam: 16, color: mayor ? '#c23350' : '#1f6f8f', borde: null });
    if (estado !== 'cambio' && estado !== 'victoria') [1, 2].forEach(b => { const q = x + (JUEGO.entrada.tactil ? (b === 2 ? -82 : 82) : (b === 1 ? -82 : 82)); D.elipse(c, q, 64, 19, 19, b === 1 ? '#ff8f5a' : '#4cc9d8', C.linea, 2); D.fraccion(c, valorRayo(b), q, 64, { tam: 14, color: C.linea, borde: null }); if (!JUEGO.entrada.tactil) D.texto(c, b === 1 ? 'Z' : 'X', q + (b === 1 ? 26 : -26), 78, { tam: 10, color: C.linea, borde: null }); });
    if (cuenta?.comparo) {
      const { x: a, y: b, bien } = cuenta.comparo, op = { tam: 15, color: C.linea, borde: null }; c.globalAlpha = Math.min(1, cuenta.t * 2.5);
      D.caja(c, x - 96, 94, 192, 44, 10, bien ? '#bfe6b4' : '#ffd0d2', C.linea, 2); D.fraccion(c, a, x - 72, 116, op); D.texto(c, F.valor(a) > F.valor(b) ? '>' : '<', x - 46, 116, { ...op, tam: 18 }); D.fraccion(c, b, x - 20, 116, op); D.texto(c, bien ? '¡Bien!' : 'Se recupera', x + 44, 116, { ...op, tam: 12 }); c.globalAlpha = 1;
    }
    c.restore();
  }

  /* La vida como figura, para leer la fracción (isla 2). x, y es el centro. */
  function figuraVida(c, x, y) {
    const n = e.max, color = i => llenar() ? (e.orden.indexOf(i) < e.max - e.vida ? '#4cc9d8' : '#fff4d9') : e.orden.indexOf(i) < e.vida ? '#ff5d73' : '#fff4d9', r = 23;
    if (ficha.vidaComo === 'circulo') for (let i = 0; i < n; i++) { const g = -Math.PI / 2; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, g + i * D.TAU / n, g + (i + 1) * D.TAU / n); c.closePath(); D.forma(c, color(i), C.linea, 2); }
    else if (ficha.vidaComo === 'cuadro') for (let i = 0; i < n; i++) { const k = 2, f = Math.ceil(n / k); D.caja(c, x - r + (i % k) * 2 * r / k, y - r + Math.floor(i / k) * 2 * r / f, 2 * r / k, 2 * r / f, 0, color(i), C.linea, 2); }
    else for (let i = 0; i < n; i++) D.caja(c, x - 80 + i * 160 / n, y - 14, 160 / n, 28, 0, color(i), C.linea, 2);
  }

  function marcador(c) {
    c.save();
    D.corazones(c, 22, 22, JUEGO.partida);
    for (let i = 0; i < maxChispas(); i++) { const x = 19 + i * 17, y = 46, falta = h.sinChispas > 0 ? Math.sin(JUEGO.tiempo * 50) * 2 : 0; D.poli(c, [[x - 6 + falta, y], [x + falta, y - 8], [x + 6 + falta, y], [x + falta, y + 8]], i < h.chispas ? '#ffe07a' : 'rgba(43,33,64,.5)', C.linea, 1.6); }
    if (JUEGO.vertical) c.translate(JUEGO.ANCHO / 2 - 322, 66);      // en vertical la barra va debajo de los corazones
    // Vida del enemigo: una barra partida en partes iguales
    const w = 210, x0 = 206, y0 = 24, a = 20, n = e.max;
    D.texto(c, ficha.nombre + (ficha.vida.length > 1 ? `: ronda ${ronda + 1} de ${ficha.vida.length}` : ''), x0 + w / 2, 12, { tam: 11.5 });
    if (comparar()) return preguntaComparar(c, x0 + w / 2);
    if (ficha.vidaComo) figuraVida(c, x0 + w / 2, 46);
    else {
      for (let i = 0; i < n; i++) D.caja(c, x0 + i * w / n, y0, w / n, a, 0, llenar() ? (i < e.max - e.vida ? '#4cc9d8' : '#fff4d9') : i < e.vida ? '#ff5d73' : '#fff4d9', C.linea, 2);
      D.fraccion(c, { n: llenar() ? e.max - e.vida : e.vida, d: partes }, x0 + w + 22, y0 + a / 2, { tam: 16 });
    }
    // Con otras partes se recuerda cuánto vale cada rayo (en táctil ya lo dicen los botones)
    if (partes !== 4 && !JUEGO.entrada.tactil) for (const b of [1, 2]) { const x = 24 + (b - 1) * 42, q = 76; D.elipse(c, x, q, 15, 15, b === 1 ? '#ff8f5a' : '#4cc9d8', C.linea, 1.6); D.fraccion(c, valorRayo(b), x, q, { tam: 11, color: C.linea, borde: null }); }
    if (!cuenta) return c.restore();
    // La operación que se acaba de hacer
    const { antes, ataque, ahora, seCura } = cuenta, y = ficha.vidaComo ? 104 : 84; c.globalAlpha = Math.min(1, cuenta.t * 2.5);
    D.caja(c, seCura ? 186 : 236, y - 26, seCura ? 250 : 150, 52, 10, '#fff4d9', C.linea, 2.2); const op = { tam: 16, color: C.linea, borde: null };
    if (seCura) { D.fraccion(c, ataque, 210, y, op); D.texto(c, 'es más que', 262, y, { ...op, tam: 12 }); D.fraccion(c, antes, 314, y, op); D.texto(c, '¡Te pasaste!', 382, y - 9, { ...op, tam: 12, color: '#c23350' }); D.texto(c, llenar() ? 'Se derrama' : 'Se recupera', 382, y + 9, { ...op, tam: 12 }); }
    else { D.fraccion(c, antes, 260, y, op); D.texto(c, llenar() ? '+' : '−', 284, y, op); D.fraccion(c, ataque, 308, y, op); D.texto(c, '=', 333, y, op); ahora.n && ahora.n < e.max || !ahora.n && llenar() || ahora.n && !llenar() ? D.fraccion(c, ahora, 358, y, op) : D.texto(c, llenar() ? '1' : '0', 358, y, { ...op, tam: 20 }); }
    c.globalAlpha = 1; c.restore();
  }
})();
