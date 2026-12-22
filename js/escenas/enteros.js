/* ENTEROS: retos sobre cuándo una fracción es igual a 1. Se explican en datos/retos_isla3.js */
(() => {
  const { el } = JUEGO, F = JUEGO.frac;

  Object.assign(JUEGO.retos.tipos, {
    /* Dos canastas: "Es 1 entero" y "No llega a 1". Se arrastra, o se toca la tarjeta y luego la canasta. */
    clasificar(r, responder) {
      let elegida = null; const bandeja = el('div', { class: 'bandeja' }), valores = new Map();
      const elegir = n => { elegida?.classList.remove('elegida'); elegida = n; n?.classList.add('elegida'); };
      const poner = (n, donde) => { donde.append(n); n.classList.remove('mal'); elegir(null); JUEGO.audio.sonar('encajar'); };
      const canastas = [['si', 'Es 1 entero'], ['no', 'No llega a 1']].map(([id, texto]) => {
        const dentro = el('div', { class: 'canasta-dentro' });
        return { id, dentro, nodo: el('div', { class: 'canasta ' + id }, el('button', { type: 'button', class: 'canasta-titulo', onclick: () => elegida ? poner(elegida, dentro) : JUEGO.ui.aviso('Primero toca una tarjeta.') }, texto), dentro) };
      });
      r.tarjetas.forEach(f => {
        const n = el('button', { class: 'tarjeta', type: 'button' }, JUEGO.fraccionHTML(f)); valores.set(n, F.leer(f)); bandeja.append(n);
        JUEGO.arrastrar(n, {
          alSoltar(x, y) { const c = canastas.find(c => JUEGO.estaDentro(x, y, c.nodo, 6)); poner(n, c ? c.dentro : bandeja); },
          alTocar() { if (n.parentNode !== bandeja) return poner(n, bandeja); elegir(elegida === n ? null : n); JUEGO.audio.sonar('boton'); }
        });
      });
      return el('div', { class: 'rompe clasificar' }, bandeja, el('div', { class: 'canastas' }, canastas.map(c => c.nodo)), el('button', { class: 'boton listo', type: 'button', onclick: () => {
        if (bandeja.children.length) return responder(false, null, 'Todavía hay tarjetas sin guardar.');
        const malas = canastas.flatMap(c => [...c.dentro.children].filter(n => { const f = valores.get(n); return (f.n === f.d) !== (c.id === 'si'); }));
        if (!malas.length) return responder(true, null, '¡Muy bien! Es 1 entero cuando los dos números son iguales: están todas las partes.');
        const f = valores.get(malas[0]); responder(false, null, f.n === f.d ? `Mira {${f.n}/${f.d}}: tiene ${f.n} partes de ${f.d}. ¿Le falta alguna?` : `Mira {${f.n}/${f.d}}: le ${f.d - f.n === 1 ? 'falta 1 parte' : `faltan ${f.d - f.n} partes`} para completar ${f.d}.`);
        malas.forEach(n => n.classList.add('mal'));
      } }, 'Listo'));
    },

    /* Unir cada luna con el pedazo que le falta */
    lunas(r, responder) {
      return JUEGO.retos.emparejar(r.lunas.map(t => {
        const f = F.leer(t), falta = `${f.d - f.n}/${f.d}`;
        const pedazo = JUEGO.figura({ forma: 'circulo', partes: f.d, pintadas: Array.from({ length: f.d - f.n }, (_, i) => f.n + i) }); pedazo.classList.add('pedazo');
        const luna = JUEGO.figura({ forma: 'circulo', partes: f.d, pintadas: f.n }); luna.classList.add('luna');
        return { clave: falta, izquierda: [luna, JUEGO.fraccionHTML(t)], derecha: [pedazo, JUEGO.fraccionHTML(falta)], nombre: F.enPalabras(F.leer(falta)),
          error: `A {${t}} le ${f.d - f.n === 1 ? 'falta 1 parte' : `faltan ${f.d - f.n} partes`} de ${f.d} para ser 1.`,
          alUnir: b => { luna.querySelectorAll('*').forEach(p => p.classList.add('pintada')); b.querySelector('.fraccion').replaceWith(el('span', { class: 'es-uno' }, JUEGO.fraccionHTML(`${f.d}/${f.d}`), ' = 1')); } };
      }), responder, '¡Muy bien! Todas las lunas están enteras: cada una es 1.');
    },

    /* Echar jarras hasta llenar el vaso justo hasta 1 */
    vaso(r, responder) {
      const inicio = F.leer(r.inicio), d = inicio.d, jarras = r.jarras.map(F.leer); let echadas = [];
      const agua = el('div', { class: 'agua' }), cuenta = el('p', { class: 'cuenta', 'aria-live': 'polite' }), usadas = el('p', { class: 'rotulo-vaso' });
      const total = () => echadas.reduce((s, n) => s + n, inicio.n);
      const vaso = el('div', { class: 'vaso' }, agua, el('div', { class: 'marcas', 'aria-hidden': 'true' }, Array.from({ length: d }, () => el('span'))), el('span', { class: 'tope', 'aria-hidden': 'true' }, '1'));
      function pintar() {
        const n = total(); agua.style.height = Math.min(100, n / d * 100) + '%';
        cuenta.replaceChildren(...JUEGO.operacionHTML([r.inicio, ...echadas.flatMap(k => ['+', `${k}/${d}`]), ...(echadas.length ? ['=', `${n}/${d}`] : []), ...(n === d ? ['=', '1'] : [])]));
        usadas.textContent = r.usos ? `Jarras: ${echadas.length} de ${r.usos}` : `Jarras: ${echadas.length}`;
      }
      function vaciar() { echadas = []; pintar(); }
      function echar(k) {
        echadas.push(k); JUEGO.audio.sonar('encajar'); const n = total(); pintar();
        const operacion = `{${r.inicio}} + ` + echadas.map(x => `{${x}/${d}}`).join(' + ') + ` = {${n}/${d}}`;
        if (n > d) { vaso.classList.add('derrama'); setTimeout(() => vaso.classList.remove('derrama'), 600); const antes = d - (n - k); responder(false, null, `¡Se derramó! Solo faltaba {${antes}/${d}} y echaste {${k}/${d}}. Empieza otra vez.`); return vaciar(); }
        if (r.usos && n === d && echadas.length !== r.usos) { responder(false, null, `Llegaste a 1, pero con ${echadas.length} ${echadas.length === 1 ? 'jarra' : 'jarras'}. Hazlo con ${r.usos}.`); return vaciar(); }
        if (r.usos && n < d && echadas.length >= r.usos) { responder(false, null, `${operacion}. Ya usaste las ${r.usos} jarras y falta {${d - n}/${d}}. Prueba otra combinación.`); return vaciar(); }
        if (n === d) responder(true, null, `¡Lleno! ${operacion}, que es 1.`);
      }
      pintar();
      return el('div', { class: 'rompe' }, el('div', { class: 'lectura-mesa' }, vaso, el('div', { class: 'jarras' }, usadas,
        jarras.map(j => el('button', { class: 'tarro', type: 'button', 'aria-label': 'Echar ' + F.enPalabras(j), onclick: () => echar(j.n) }, el('span', { class: 'jarra', 'aria-hidden': 'true' }), 'Echar', JUEGO.fraccionHTML(`${j.n}/${j.d}`))),
        el('button', { class: 'boton suave', type: 'button', onclick: vaciar }, 'Empezar otra vez'))), cuenta);
    }
  });
})();
