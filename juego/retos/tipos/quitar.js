/* Resta: quitar piezas hasta que quede una fracción. */
{
  const { el, frac, retos } = JUEGO;

  retos.tipos.quitar = function (r, responder) {
    const total = r.piezas.reduce((s, f) => frac.sumar(s, frac.leer(f)), { n: 0, d: 1 });
    const quedan = frac.leer(r.dejar);
    const d = quedan.d;
    const inicio = (total.n * d) / total.d + '/' + d;
    const cuenta = el('p', { class: 'cuenta', 'aria-live': 'polite' });
    const t = JUEGO.tableroPiezas({
      piezas: r.piezas,
      puestas: true,
      zona: () => barra,
      alCambiar: contar,
    });
    const barra = retos.regla(d, t.molde);
    function contar(resultado = '?') {
      cuenta.replaceChildren(
        ...JUEGO.operacionHTML([inicio, ...t.enBandeja().flatMap((f) => ['−', f]), '=', resultado]),
      );
    }
    contar();
    return el(
      'div',
      { class: 'rompe quitar' },
      barra,
      cuenta,
      el('p', { class: 'rotulo' }, 'Piezas que quitaste:'),
      t.bandeja,
      retos.botonListo('Listo', () => {
        const fuera = t.enBandeja();
        const s = t.suma();
        const n = (s.n * d) / s.d;
        const resta =
          [retos.enTexto(inicio), ...fuera.map(retos.enTexto)].join(' − ') +
          ` = ${retos.enTexto(n + '/' + d)}`;
        if (!fuera.length)
          return responder(false, null, 'Toca o arrastra las piezas que quieras quitar.');
        if (n === quedan.n) {
          t.bloquear();
          contar(r.dejar);
          return responder(true, null, `¡Muy bien! ${resta}`);
        }
        responder(
          false,
          null,
          `${resta}. ${n > quedan.n ? 'Falta quitar más' : 'Quitaste demasiado'}: deben quedar ${retos.enTexto(r.dejar)}.`,
        );
      }),
    );
  };
}
