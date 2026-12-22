/* Poner fracciones de menor a mayor. */
{
  const { el, retos } = JUEGO;

  retos.tipos.ordenar = function (r, responder) {
    const bandeja = el('div', { class: 'bandeja fichas' });
    const valores = new Map();
    const huecos = r.fracciones.map(() => el('div', { class: 'casilla-hueco' }));
    const poner = (n, h) => {
      if (h.firstChild) bandeja.append(h.firstChild);
      h.append(n);
      n.classList.remove('mal');
      JUEGO.audio.sonar('encajar');
    };
    const guardar = (n) => {
      bandeja.append(n);
      n.classList.remove('mal');
      JUEGO.audio.sonar('encajar');
    };
    r.fracciones.forEach((f) => {
      const n = el(
        'button',
        { class: 'ficha', type: 'button' },
        JUEGO.fraccionHTML(f),
        r.figuras && retos.barraDe(f),
      );
      valores.set(n, f);
      bandeja.append(n);
      JUEGO.arrastrar(n, {
        alSoltar(x, y) {
          const h = huecos.find((h) => JUEGO.estaDentro(x, y, h, 14));
          if (h && h !== n.parentNode) poner(n, h);
          else if (!h && n.parentNode !== bandeja) guardar(n);
        },
        alTocar() {
          if (n.parentNode !== bandeja) return guardar(n);
          const h = huecos.find((h) => !h.firstChild);
          if (h) poner(n, h);
        },
      });
    });
    return el(
      'div',
      { class: 'rompe ordenar' },
      el('div', { class: 'ecuacion' }, huecos),
      el(
        'div',
        { class: 'de-menor' },
        el('span', {}, 'Menor'),
        el('span', { class: 'flecha', 'aria-hidden': 'true' }),
        el('span', {}, 'Mayor'),
      ),
      bandeja,
      retos.botonListo('Listo', () => {
        if (huecos.some((h) => !h.firstChild))
          return responder(false, null, 'Todavía hay espacios vacíos.');
        const l = huecos.map((h) => valores.get(h.firstChild));
        const i = l.findIndex((f, k) => k && retos.valorDe(f) < retos.valorDe(l[k - 1]));
        if (i < 0)
          return responder(
            true,
            null,
            `¡Muy bien! De menor a mayor: ${l.map((f) => `{${f}}`).join(', ')}.`,
          );
        responder(false, null, 'Revisa: ' + JUEGO.explicarMayor(l[i - 1], l[i]));
        [i - 1, i].forEach((k) => huecos[k].firstChild.classList.add('mal'));
      }),
    );
  };
}
