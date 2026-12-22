/* Suma: juntar piezas hasta llegar a una fracción. */
{
  const { el, frac, retos } = JUEGO;

  retos.tipos.armar = function (r, responder) {
    const meta = frac.leer(r.objetivo);
    const cuenta = el('p', { class: 'cuenta', 'aria-live': 'polite' });
    const t = JUEGO.tableroPiezas({
      piezas: r.piezas,
      zona: () => barra,
      maximo: 1,
      alCambiar: contar,
      alLleno: () => JUEGO.ui.aviso('No cabe más: la barra mide 1 entero.'),
    });
    const barra = retos.regla(
      meta.d,
      el(
        'div',
        { class: 'meta', style: `--v:${frac.valor(meta)}` },
        el('span', {}, JUEGO.fraccionHTML(r.objetivo)),
      ),
      t.molde,
    );
    function contar(resultado = '?') {
      const v = t.enMolde();
      cuenta.replaceChildren(
        ...(v.length
          ? JUEGO.operacionHTML(v.flatMap((f, i) => (i ? ['+', f] : [f])).concat('=', resultado))
          : ['Pon piezas en la barra.']),
      );
    }
    contar();
    return el(
      'div',
      { class: 'rompe' },
      barra,
      cuenta,
      t.bandeja,
      retos.botonListo('Listo', () => {
        const v = t.enMolde();
        const s = t.suma();
        const falta = frac.valor(s) - frac.valor(meta);
        if (!v.length) return responder(false, null, 'Primero pon piezas en la barra.');
        const suma =
          v.map(retos.enTexto).join(' + ') +
          ` = ${retos.enTexto((s.n * meta.d) / s.d + '/' + meta.d)}`;
        if (Math.abs(falta) < 1e-9) {
          t.bloquear();
          contar(r.objetivo);
          return responder(true, null, `¡Muy bien! ${suma}`);
        }
        responder(
          false,
          null,
          `${suma}. ${falta > 0 ? 'Te pasaste' : 'Todavía falta'} para ${retos.enTexto(r.objetivo)}.`,
        );
      }),
    );
  };
}
