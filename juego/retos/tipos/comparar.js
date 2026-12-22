/* Elegir el signo. La balanza se inclina. */
{
  const { el, frac, retos } = JUEGO;

  retos.tipos.comparar = function (r, responder) {
    const plato = (f) =>
      el('div', { class: 'plato' }, r.figuras && retos.barraDe(f), JUEGO.fraccionHTML(f));
    const brazo = el('div', { class: 'brazo' }, plato(r.a), plato(r.b));
    const bien =
      Math.sign(retos.valorDe(r.a) - retos.valorDe(r.b)) *
      (Math.abs(retos.valorDe(r.a) - retos.valorDe(r.b)) > 1e-9 ? 1 : 0);
    const signo = (s, texto, valor) =>
      el(
        'button',
        {
          class: 'opcion signo-boton',
          type: 'button',
          onclick: (e) => {
            if (valor === bien) {
              balanza.dataset.lado = bien > 0 ? 'izq' : bien < 0 ? 'der' : 'igual';
              return responder(
                true,
                e.currentTarget,
                '¡Muy bien! ' + JUEGO.explicarMayor(r.a, r.b),
              );
            }
            const x = frac.leer(r.a);
            const y = frac.leer(r.b);
            responder(
              false,
              e.currentTarget,
              bien === 0
                ? 'Mira si a alguna le faltan partes para ser 1.'
                : x.d === y.d
                  ? 'Las partes miden lo mismo. Fíjate cuál tiene más partes.'
                  : 'Tienen la misma cantidad de partes. Fíjate cuáles partes son más grandes.',
            );
          },
        },
        el('span', { class: 'signo' }, s),
        el('small', {}, texto),
      );
    const balanza = el(
      'div',
      { class: 'balanza' },
      brazo,
      el('div', { class: 'poste', 'aria-hidden': 'true' }),
    );
    return el(
      'div',
      { class: 'rompe comparar' },
      balanza,
      el(
        'div',
        { class: 'opciones-reto signos' },
        signo('<', 'es menor que', -1),
        signo('=', 'es igual a', 0),
        signo('>', 'es mayor que', 1),
      ),
    );
  };
}
