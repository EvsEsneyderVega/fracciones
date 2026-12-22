/* Poner las fichas que faltan en una operación. */
{
  const { el, frac, retos } = JUEGO;

  retos.tipos.completar = function (r, responder) {
    const huecos = [];
    const bandeja = el('div', { class: 'bandeja fichas' });
    const valores = new Map();
    const cara = (f) => {
      const q = frac.leer(f);
      return [JUEGO.fraccionHTML(f), JUEGO.figura({ forma: 'barra', partes: q.d, pintadas: q.n })];
    };
    const fila = el(
      'div',
      { class: 'ecuacion' },
      r.operacion.map((p) => {
        if (p === '?') {
          const h = el('div', { class: 'casilla-hueco' });
          huecos.push(h);
          return h;
        }
        return /\//.test(p)
          ? el('div', { class: 'ficha fija' }, cara(p))
          : el('span', { class: 'signo' }, p);
      }),
    );
    function poner(n, h) {
      if (h.firstChild) bandeja.append(h.firstChild);
      h.append(n);
      JUEGO.audio.sonar('encajar');
    }
    function guardarFicha(n) {
      bandeja.append(n);
      JUEGO.audio.sonar('encajar');
    }
    r.fichas.forEach((f) => {
      const n = el('button', { class: 'ficha', type: 'button' }, cara(f));
      valores.set(n, f);
      bandeja.append(n);
      JUEGO.arrastrar(n, {
        alSoltar(x, y) {
          const h = huecos.find((h) => JUEGO.estaDentro(x, y, h, 14));
          if (h && h !== n.parentNode) poner(n, h);
          else if (!h && n.parentNode !== bandeja) guardarFicha(n);
        },
        alTocar() {
          if (n.parentNode !== bandeja) return guardarFicha(n);
          const h = huecos.find((h) => !h.firstChild);
          if (h) poner(n, h);
          else JUEGO.ui.aviso('Toca una ficha puesta para devolverla.');
        },
      });
    });
    return el(
      'div',
      { class: 'rompe' },
      fila,
      bandeja,
      retos.botonListo('Listo', () => {
        if (huecos.some((h) => !h.firstChild))
          return responder(false, null, 'Todavía hay espacios vacíos.');
        let i = 0;
        const p = r.operacion.map((x) => (x === '?' ? valores.get(huecos[i++].firstChild) : x));
        const igual = p.indexOf('=');
        const calcular = (l) =>
          l.reduce(
            (s, x, k) =>
              k % 2
                ? s
                : k === 0
                  ? frac.leer(x)
                  : l[k - 1] === '−'
                    ? frac.restar(s, frac.leer(x))
                    : frac.sumar(s, frac.leer(x)),
            null,
          );
        const izq = calcular(p.slice(0, igual));
        const der = calcular(p.slice(igual + 1));
        const escrito = p
          .slice(0, igual)
          .map((x) => (/\//.test(x) ? retos.enTexto(x) : x))
          .join(' ');
        if (izq.n < 0)
          return responder(
            false,
            null,
            `${escrito} no se puede: quieres quitar más de lo que tienes.`,
          );
        const bien = Math.abs(frac.valor(izq) - frac.valor(der)) < 1e-9;
        const cuentaReal = `${escrito} = {${izq.n}/${izq.d}}`;
        responder(
          bien,
          null,
          bien
            ? `¡Muy bien! ${cuentaReal}`
            : `${cuentaReal}, y necesitas ${p
                .slice(igual + 1)
                .map(retos.enTexto)
                .join(' ')}.`,
        );
      }),
    );
  };
}
