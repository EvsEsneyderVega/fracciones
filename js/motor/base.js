/* BASE: el objeto JUEGO, donde vive todo, y ayudas para fracciones y textos. */
const JUEGO = {
  datos: { islas: {}, retos: {} },   // lo llenan los archivos de la carpeta datos
  escenas: {},                       // lo llenan los archivos de js/escenas
  partida: null,                     // la partida actual (ver guardado.js)
  ANCHO: 640,
  ALTO: 360
};

/* ---------- Fracciones ---------- */
JUEGO.frac = {
  mcd(a, b) { return b ? this.mcd(b, a % b) : Math.abs(a); },
  leer(texto) { const [n, d] = String(texto).split('/').map(Number); return { n, d: d || 1 }; },
  sumar(a, b) { const d = a.d * b.d / this.mcd(a.d, b.d); return { n: a.n * d / a.d + b.n * d / b.d, d }; },
  restar(a, b) { return this.sumar(a, { n: -b.n, d: b.d }); },
  simplificar(f) { const m = this.mcd(f.n, f.d) || 1; return { n: f.n / m, d: f.d / m }; },
  escribir(f) { return f.d === 1 ? String(f.n) : f.n + '/' + f.d; },
  valor(f) { return f.n / f.d; },
  enPalabras(f) {
    const nombres = { 2: 'medio', 3: 'tercio', 4: 'cuarto', 5: 'quinto', 6: 'sexto', 7: 'séptimo', 8: 'octavo', 9: 'noveno', 10: 'décimo', 12: 'doceavo' };
    if (f.d === 1) return f.n + ' sobre 1';
    const base = nombres[f.d] || f.d + 'avo';
    return (f.n === 1 ? 'un ' : f.n + ' ') + base + (f.n === 1 ? '' : 's');
  }
};

/* ---------- Crear elementos HTML ----------
   JUEGO.el('button', { class: 'boton', onclick: f }, 'Texto', otroElemento) */
JUEGO.el = function (etiqueta, atributos, ...hijos) {
  const e = document.createElement(etiqueta);
  for (const [k, v] of Object.entries(atributos || {})) {
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...hijos.flat().filter(h => h != null && h !== false));
  return e;
};

/* Dibuja una fracción con su raya: JUEGO.fraccionHTML('3/4') */
JUEGO.fraccionHTML = function (texto) {
  const f = JUEGO.frac.leer(texto);
  if (!String(texto).includes('/')) return JUEGO.el('span', {}, String(f.n));
  return JUEGO.el('span', { class: 'fraccion', role: 'img', 'aria-label': JUEGO.frac.enPalabras(f) },
    JUEGO.el('span', {}, String(f.n)), JUEGO.el('span', {}, String(f.d)));
};

/* Convierte "quita {1/4}" en texto con fracciones dibujadas */
JUEGO.textoHTML = function (texto) {
  return texto.split(/(\{\d+\/\d+\})/).filter(Boolean)
    .map(t => /^\{\d+\/\d+\}$/.test(t) ? JUEGO.fraccionHTML(t.slice(1, -1)) : document.createTextNode(t));
};
JUEGO.textoHablado = texto => texto.replace(/ \+ /g, ' más ').replace(/ − /g, ' menos ').replace(/ = /g, ' es igual a ').replace(/\{(\d+\/\d+)\}/g, (_, f) => JUEGO.frac.enPalabras(JUEGO.frac.leer(f)));
JUEGO.limitar = (v, a, b) => Math.max(a, Math.min(b, v));

/* En vertical, muestra un pedazo de una escena de 640 x 360 llenando la pantalla.
   centro y ancho: qué parte se ve.  suelo: qué altura de la escena queda en "donde" (0 arriba, 1 abajo) */
JUEGO.encuadrar = function (c, { centro, ancho, suelo, donde }, dibujar) {
  c.save();
  if (JUEGO.vertical) {
    const z = JUEGO.ANCHO / ancho;
    c.translate(JUEGO.ANCHO / 2, JUEGO.ALTO * donde); c.scale(z, z); c.translate(-centro, -suelo);
  }
  dibujar(); c.restore();
};
