/* PIEZAS: fracciones que se arrastran o se tocan. Las usan las llaves y los rompecabezas. */

/* Hace que un elemento se pueda arrastrar con el dedo o el ratón.
   alSoltar(x, y, caja)  al soltarlo después de arrastrar
   alTocar()             al tocarlo sin arrastrar, o con Enter y Espacio
   activo()              si devuelve false, no se mueve */
JUEGO.arrastrar = function (n, { alSoltar, alTocar, activo = () => true }) {
  let desde = null, arrastro = false;
  n.addEventListener('pointerdown', e => { arrastro = false; if (!activo()) return; desde = [e.clientX, e.clientY]; n.setPointerCapture(e.pointerId); });
  n.addEventListener('pointermove', e => {
    if (!desde) return;
    const dx = e.clientX - desde[0], dy = e.clientY - desde[1];
    if (Math.hypot(dx, dy) > 7) arrastro = true;
    if (arrastro) { n.classList.add('volando'); n.style.transform = `translate(${dx}px,${dy}px)`; }
  });
  const soltar = e => {
    if (!desde) return;
    desde = null; const caja = n.getBoundingClientRect();
    n.classList.remove('volando'); n.style.transform = '';
    if (arrastro && e.type === 'pointerup') alSoltar(e.clientX, e.clientY, caja);
  };
  n.addEventListener('pointerup', soltar); n.addEventListener('pointercancel', soltar);
  n.addEventListener('click', e => { if (arrastro && e.detail) { arrastro = false; return; } if (activo()) alTocar(); });
  if (n.tagName !== 'BUTTON') n.addEventListener('keydown', e => { if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat && activo()) { e.preventDefault(); alTocar(); } });
};
JUEGO.estaDentro = (x, y, nodo, margen = 24) => { const b = nodo.getBoundingClientRect(); return x > b.left - margen && x < b.right + margen && y > b.top - margen && y < b.bottom + margen; };

/* Un molde donde se juntan piezas y una bandeja con las que sobran.
   piezas: ['1/4', '2/4']   puestas: true si empiezan en el molde
   zona(): el elemento donde se sueltan   maximo: cuánto cabe en el molde
   alCambiar(): se llama al mover una pieza   alLleno(): cuando no cabe */
JUEGO.tableroPiezas = function ({ piezas, puestas = false, zona, maximo = Infinity, alCambiar, alLleno }) {
  const { el } = JUEGO, F = JUEGO.frac, valor = f => F.valor(F.leer(f));
  const molde = el('div', { class: 'molde' }), bandeja = el('div', { class: 'bandeja' }), textos = new Map();
  let quieto = false;
  const lista = nodo => [...nodo.children].map(n => textos.get(n));
  const suma = nodo => lista(nodo).reduce((s, f) => F.sumar(s, F.leer(f)), { n: 0, d: 1 });

  function pasar(n, alMolde) {
    if (alMolde && F.valor(suma(molde)) + valor(textos.get(n)) > maximo + 1e-9) { JUEGO.audio.sonar('error'); return alLleno?.(); }
    const foco = document.activeElement === n;
    (alMolde ? molde : bandeja).append(n); if (foco) n.focus({ preventScroll: true });
    JUEGO.audio.sonar('encajar'); alCambiar();
  }
  piezas.forEach(f => {
    const n = el('button', { class: 'pieza', type: 'button', style: `--v:${valor(f)}` }, JUEGO.fraccionHTML(f));
    textos.set(n, f); (puestas ? molde : bandeja).append(n);
    JUEGO.arrastrar(n, {
      activo: () => !quieto,
      alSoltar: (x, y) => { const dentro = JUEGO.estaDentro(x, y, zona()); if (dentro !== (n.parentNode === molde)) pasar(n, dentro); },
      alTocar: () => pasar(n, n.parentNode !== molde)
    });
  });
  return { molde, bandeja, enMolde: () => lista(molde), enBandeja: () => lista(bandeja), suma: () => suma(molde), bloquear() { quieto = true; molde.inert = bandeja.inert = true; } };
};

/* Escribe una operación: operacionHTML(['1/4', '+', '2/4', '=', '?']) */
JUEGO.operacionHTML = partes => partes.map(p => /^\d+\/\d+$/.test(p) ? JUEGO.fraccionHTML(p) : ` ${p} `);
