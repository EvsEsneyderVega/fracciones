/* ISLA: exploración vista desde arriba. El mapa está en datos/isla1.js */
JUEGO.escenas.isla = (() => {
  const D = JUEGO.dibujo, TAM = 32, VELOCIDAD = 125;
  const TERRENO = '~,.-fTP#pCHBR';
  let isla, ancho, alto, suelo, solido, cosas, heroe, cam, cerca, dormidos = {}, deIsla = null;
  const PALABRAS = { personaje: 'Hablar', letrero: 'Leer', cofre: 'Abrir', fogata: 'Descansar', R: 'Romper', barco: 'Navegar', taller: 'Practicar' };
  const objetivo = document.getElementById('objetivo'), botonUsar = document.querySelector('#tactil-isla button');

  /* Lee las letras del mapa y prepara todo */
  function cargar() {
    isla = JUEGO.datos.islas[JUEGO.partida.isla];
    alto = isla.mapa.length; ancho = Math.max(...isla.mapa.map(f => f.length));
    suelo = []; solido = []; cosas = [];
    for (let y = 0; y < alto; y++) { suelo.push(Array(ancho).fill('~')); solido.push(Array(ancho).fill(false)); }
    for (let y = 0; y < alto; y++) for (let x = 0; x < ancho; x++) {
      const letra = isla.mapa[y][x] || '~';
      if (TERRENO.includes(letra)) {
        suelo[y][x] = letra;
        if ('~TP#C'.includes(letra)) solido[y][x] = true;
        if (letra === 'B') solido[y][x] = !JUEGO.hecho('puente');
        if (letra === 'R') solido[y][x] = !JUEGO.hecho('rocas');
        if (letra === 'H') for (let i = 0; i < 6; i++) if (solido[y + (i / 3 | 0)]) solido[y + (i / 3 | 0)][x + i % 3] = true;
        if ('TPCR'.includes(letra)) cosas.push({ tipo: letra, x: x * TAM + 16, y: y * TAM + 30 });
        if (letra === 'H') cosas.push({ tipo: 'H', x: x * TAM, y: y * TAM + 62, arriba: y * TAM });
        continue;
      }
      const e = isla.entidades[letra];
      if (!e) { console.warn(`La letra "${letra}" del mapa (fila ${y + 1}, columna ${x + 1}) no está en "entidades".`); suelo[y][x] = '.'; continue; }
      suelo[y][x] = e.piso === 'auto' ? (suelo[y][x - 1] || '.') : e.piso;
      const id = e.tipo === 'recoger' ? `recoger:${letra}${x},${y}` : letra;
      const cosa = { ...e, id, x: x * TAM + 16, y: y * TAM + 28 };
      if (e.tipo === 'inicio') { isla.inicio = { x: cosa.x, y: cosa.y }; continue; }
      if (e.tipo === 'enemigo' && JUEGO.hecho('enemigo:' + id)) continue;
      if (e.tipo === 'recoger' && JUEGO.hecho(id)) continue;
      if (!['enemigo', 'recoger'].includes(e.tipo)) solido[y][x] = true;
      cosa.cx = cosa.x; cosa.cy = cosa.y; cosas.push(cosa);
    }
  }
  const esSolido = (px, py) => solido[Math.floor(py / TAM)]?.[Math.floor(px / TAM)] ?? true;
  const libre = (x, y) => !esSolido(x - 8, y - 9) && !esSolido(x + 8, y - 9) && !esSolido(x - 8, y) && !esSolido(x + 8, y);

  function refrescarObjetivo() {
    const o = isla.objetivos.find(o => !JUEGO.hecho(o.hecho));
    objetivo.textContent = o ? o.texto : 'Isla completada. Puedes seguir explorando.';
  }

  /* ---------- Qué pasa al usar cada cosa ---------- */
  const usar = {
    personaje(e) { hablar(e.dialogo); },
    letrero(e) { hablar(e.dialogo); },
    fogata() {
      const p = JUEGO.partida, lleno = p.vida >= p.corazones; p.vida = p.corazones; JUEGO.guardado.guardar(false);
      JUEGO.audio.sonar('bien'); JUEGO.ui.dialogo('Fogata', [lleno ? 'El calor te hace sentir bien. Tu avance quedó guardado.' : 'Descansaste. Recuperaste todos tus corazones y tu avance quedó guardado.']);
    },
barco() { JUEGO.ir('mapa'); },
    taller() { JUEGO.taller.abrir(); },
    altar(e) {
      if (JUEGO.hecho('altar:' + e.id)) return JUEGO.ui.aviso('Este altar ya está completo.');
      JUEGO.retos.abrir(e.retos, () => {
        JUEGO.marcar('altar:' + e.id); JUEGO.audio.sonar('premio');
        if (e.arregla) { JUEGO.marcar(e.arregla); cargar(); }
        JUEGO.ui.dialogo('Altar completo', [e.arregla ? JUEGO.datos.textos.puenteListo : JUEGO.inventario.dar(e.recompensa)]);
        JUEGO.guardado.guardar(false); refrescarObjetivo();
      }, { titulo: 'Altar de fracciones' });
    },
    cofre(e) {
      if (JUEGO.hecho('cofre:' + e.id)) return JUEGO.ui.aviso('Este cofre ya está abierto.');
      const llave = JUEGO.datos.llaves[e.llave], faltan = Object.keys(llave.piezas).filter(k => !JUEGO.partida.piezas.includes(k)).length;
      if (faltan) return JUEGO.ui.dialogo('Cofre cerrado', [`Se abre con la ${llave.nombre.toLowerCase()}. ${faltan === 1 ? 'Te falta 1 pieza.' : `Te faltan ${faltan} piezas.`}`]);
      JUEGO.cerradura.abrir(e.llave, () => {
        const texto = JUEGO.inventario.dar(e.recompensa); JUEGO.marcar('cofre:' + e.id); JUEGO.audio.sonar('premio'); refrescarObjetivo();
        const o = e.recompensa.objeto && JUEGO.datos.objetos[e.recompensa.objeto];
        JUEGO.ui.dialogo('¡Cofre abierto!', o ? [texto, o.descripcion] : [texto], () => { if (e.final) JUEGO.ir('final'); });
      });
    },
    R() {
      if (!JUEGO.inventario.tiene('martillo')) return JUEGO.ui.dialogo('Rocas', [JUEGO.datos.textos.rocas]);
      JUEGO.audio.sonar('romper'); JUEGO.marcar('rocas'); cargar(); refrescarObjetivo(); JUEGO.ui.aviso('¡El camino al templo está libre!');
    },
    B() { JUEGO.ui.dialogo('Puente', [JUEGO.datos.textos.puenteRoto]); }
  };
  function hablar(id) {
    const d = JUEGO.datos.dialogos[id], charla = d.charlas.find(c => !c.despues || JUEGO.hecho(c.despues));
    JUEGO.ui.dialogo(d.nombre, charla.texto, () => { JUEGO.marcar('hablar:' + id); refrescarObjetivo(); });
  }
  function buscarCerca() {
    let mejor = null, d = 40;
    for (const e of cosas) {
      if (!usar[e.tipo] || (e.tipo === 'R' && JUEGO.hecho('rocas'))) continue;
      const k = Math.hypot(e.x - heroe.x, e.y - 6 - heroe.y) - (e.tipo === 'barco' ? 36 : 0); if (k < d) { d = k; mejor = e; }
    }
    if (!mejor && !JUEGO.hecho('puente')) for (const dx of [-26, 26]) {
      const col = Math.floor((heroe.x + dx) / TAM), fil = Math.floor(heroe.y / TAM);
      if (suelo[fil]?.[col] === 'B') return { tipo: 'B', x: col * TAM + 16, y: fil * TAM + 28 };
    }
    return mejor;
  }
  function guardarPos() { JUEGO.avance().pos = { x: Math.round(heroe.x), y: Math.round(heroe.y) }; }

  return {
    hud: true,
    vistaAlta: true,
    entrar({ enemigo, resultado } = {}) {
      if (deIsla !== JUEGO.partida.isla) { dormidos = {}; deIsla = JUEGO.partida.isla; }
      cargar(); JUEGO.audio.musica(isla.musica);
      const p = JUEGO.partida, av = JUEGO.avance();
      if (resultado === 'huyo') dormidos[enemigo] = 3.5;
      if (resultado === 'perdio') { const f = cosas.find(e => e.tipo === 'fogata'); av.pos = { x: f.x, y: f.y + 26 }; p.vida = p.corazones; }
      const pos = av.pos && libre(av.pos.x, av.pos.y) ? av.pos : isla.inicio;
      heroe = { x: pos.x, y: pos.y, dir: 'abajo', andar: 0 };
      cam = null; refrescarObjetivo(); guardarPos(); JUEGO.guardado.guardar(false);
      // Tregua si la partida empieza junto a un enemigo
      for (const e of cosas) if (e.tipo === 'enemigo' && Math.hypot(e.x - heroe.x, e.y - heroe.y) < 60) dormidos[e.id] = Math.max(dormidos[e.id] || 0, 2.5);
      if (resultado === 'perdio') JUEGO.ui.dialogo(null, [JUEGO.datos.textos.derrota]);
    },
    actualizar(dt) {
      const E = JUEGO.entrada, dx = E.pulsada('der') - E.pulsada('izq'), dy = E.pulsada('abajo') - E.pulsada('arriba');
      if (dx || dy) {
        const k = VELOCIDAD * dt / Math.hypot(dx, dy);
        if (libre(heroe.x + dx * k, heroe.y)) heroe.x += dx * k;
        if (libre(heroe.x, heroe.y + dy * k)) heroe.y += dy * k;
        heroe.dir = dx ? (dx > 0 ? 'der' : 'izq') : dy > 0 ? 'abajo' : 'arriba'; heroe.andar += dt;
      } else heroe.andar = 0;

      for (const e of [...cosas]) {
        const d = Math.hypot(e.x - heroe.x, e.y - heroe.y);
        if (e.tipo === 'recoger' && d < 22) {
          cosas.splice(cosas.indexOf(e), 1); JUEGO.audio.sonar('encajar'); JUEGO.ui.aviso(JUEGO.inventario.dar(e.recompensa)); JUEGO.marcar(e.id);
        }
        if (e.tipo === 'enemigo') {
          const t = JUEGO.tiempo * .7 + e.cx; e.x = e.cx + Math.sin(t) * 18; e.y = e.cy + Math.sin(t * 1.7) * 7;
          if (dormidos[e.id] > 0) { dormidos[e.id] -= dt; continue; }
          if (d < 24) { guardarPos(); return JUEGO.ir('combate', { id: e.id, enemigo: e.enemigo, recompensa: e.recompensa }); }
        }
      }
      cerca = buscarCerca();
      const palabra = cerca ? PALABRAS[cerca.tipo] || 'Usar' : 'Usar';
      if (botonUsar.textContent !== palabra) botonUsar.textContent = palabra;
      botonUsar.classList.toggle('apagado', !cerca);
      if (cerca && E.tocada('accion')) { guardarPos(); usar[cerca.tipo](cerca); }
      guardarPos();
    },
    dibujar(c) {
      const W = JUEGO.ANCHO, H = JUEGO.ALTO, t = JUEGO.tiempo;
      // Con controles táctiles la cámara se pasa un poco del borde, para que los botones no tapen al héroe
      const tactil = JUEGO.entrada.tactil, ladoX = tactil && !JUEGO.vertical ? 130 : 0, abajo = JUEGO.vertical ? H * .32 : tactil ? 60 : 0;
      const mx = JUEGO.limitar(heroe.x - W / 2, -ladoX, ancho * TAM - W + ladoX), my = JUEGO.limitar(heroe.y - H * (JUEGO.vertical ? .45 : .5), 0, alto * TAM - H + abajo);
      cam = cam ? { x: cam.x + (mx - cam.x) * .14, y: cam.y + (my - cam.y) * .14 } : { x: mx, y: my };
      c.save(); c.translate(-Math.round(cam.x * 2) / 2, -Math.round(cam.y * 2) / 2);
      const x0 = Math.floor(cam.x / TAM), y0 = Math.floor(cam.y / TAM), agua = (x, y) => { const l = suelo[y]?.[x]; return !l || l === '~' || l === 'B'; };
      for (let y = y0; y <= y0 + Math.ceil(H / TAM); y++) for (let x = x0; x <= x0 + Math.ceil(W / TAM); x++) {
        const l = suelo[y]?.[x] || '~';        // más allá del mapa hay mar
        if (l === '#') D.muro(c, x * TAM, y * TAM, x, y, suelo[y + 1] && suelo[y + 1][x] !== '#');
        else D.terreno(c, l === 'C' || l === 'R' ? 'p' : l === 'P' ? ',' : l, x * TAM, y * TAM, x, y, t, (a, b) => agua(x + a, y + b), (a, b) => '.fTH'.includes(suelo[y + b]?.[x + a] || '~'));
        if (l === 'B') D.puente(c, x * TAM, y * TAM, !JUEGO.hecho('puente'));
      }
      const visibles = cosas.filter(e => e.x > cam.x - 110 && e.x < cam.x + W + 40 && e.y > cam.y - 20 && e.y < cam.y + H + 70 && !(e.tipo === 'R' && JUEGO.hecho('rocas')));
      for (const e of [...visibles, { tipo: 'heroe', x: heroe.x, y: heroe.y }].sort((a, b) => a.y - b.y)) pintar(c, e, t);
      if (cerca && !JUEGO.ui.hayCapa()) {
        const alto = { cofre: 44, altar: 60, barco: 66, taller: 62, R: 40, B: 34 }[cerca.tipo] || 46, y = cerca.y - alto + Math.sin(t * 5) * 2, palabra = PALABRAS[cerca.tipo] || 'Usar';
        const w = palabra.length * 6.4 + 16; D.caja(c, cerca.x - w / 2, y - 9, w, 18, 9, '#fff4d9', JUEGO.color.linea, 1.8); D.texto(c, palabra, cerca.x, y + .5, { tam: 11, color: JUEGO.color.linea, borde: null });
      }
      c.restore(); D.corazones(c, 22, 22, JUEGO.partida);
    }
  };

  function pintar(c, e, t) {
    const llave = e.llave && JUEGO.datos.llaves[e.llave];
    switch (e.tipo) {
      case 'heroe': return D.persona(c, e.x, e.y, JUEGO.partida.heroe, heroe.dir, heroe.andar);
      case 'personaje': return D.persona(c, e.x, e.y, e.aspecto, Math.abs(heroe.x - e.x) < 70 && Math.abs(heroe.x - e.x) > 18 ? (heroe.x > e.x ? 'der' : 'izq') : 'abajo');
      case 'H': return D.cosas.H(c, e.x, e.arriba);
      case 'altar': return D.cosas.altar(c, e.x, e.y, t, JUEGO.hecho('altar:' + e.id));
      case 'cofre': return D.cosas.cofre(c, e.x, e.y, t, JUEGO.hecho('cofre:' + e.id), llave.color, e.final);
      case 'recoger': return D.cosas.manzana(c, e.x, e.y, t);
      case 'enemigo': {
        const f = JUEGO.datos.enemigos[e.enemigo]; D.sombra(c, e.x, e.y - 1, 14);
        c.globalAlpha = dormidos[e.id] > 0 ? .45 : 1; D.enemigo(c, e.x, e.y - (f.dibujo === 'murcielago' ? 8 : 0), f, t, { mira: heroe.x > e.x ? 1 : -1, escala: f.jefe ? .75 : .8 }); c.globalAlpha = 1; return;
      }
      default: return D.cosas[e.tipo](c, e.x, e.y, 'TP'.includes(e.tipo) ? Math.sin(t * 1.3 + e.x) : t);
    }
  }
})();
