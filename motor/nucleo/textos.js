/* Textos con fracciones: escritos en la pantalla o leídos en voz alta. */

/* Dibuja una fracción con su raya: JUEGO.fraccionHTML('3/4') */
JUEGO.fraccionHTML = function (texto) {
  const f = JUEGO.frac.leer(texto);
  if (!String(texto).includes('/')) return JUEGO.el('span', {}, String(f.n));
  return JUEGO.el(
    'span',
    { class: 'fraccion', role: 'img', 'aria-label': JUEGO.frac.enPalabras(f) },
    JUEGO.el('span', {}, String(f.n)),
    JUEGO.el('span', {}, String(f.d)),
  );
};

/* Convierte "quita {1/4}" en texto con fracciones dibujadas */
JUEGO.textoHTML = function (texto) {
  return texto
    .split(/(\{\d+\/\d+\})/)
    .filter(Boolean)
    .map((t) =>
      /^\{\d+\/\d+\}$/.test(t) ? JUEGO.fraccionHTML(t.slice(1, -1)) : document.createTextNode(t),
    );
};

/* Cómo se lee en voz alta */
JUEGO.textoHablado = (texto) =>
  texto
    .replace(/ \+ /g, ' más ')
    .replace(/ − /g, ' menos ')
    .replace(/ = /g, ' es igual a ')
    .replace(/\{(\d+\/\d+)\}/g, (_, f) => JUEGO.frac.enPalabras(JUEGO.frac.leer(f)));
