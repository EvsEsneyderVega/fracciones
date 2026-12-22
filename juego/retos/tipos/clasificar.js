/* Separar las fracciones que son 1 de las que no llegan. */
{
  const { el, frac, retos } = JUEGO;

  /* Dos canastas: "Es 1 entero" y "No llega a 1". Se arrastra, o se toca la tarjeta y luego la canasta. */
  retos.tipos.clasificar = function (r, responder) {
    let elegida = null;
    const bandeja = el('div', { class: 'bandeja' });
    const valores = new Map();
    const elegir = (n) => {
      elegida?.classList.remove('elegida');
      elegida = n;
      n?.classList.add('elegida');
    };
    const poner = (n, donde) => {
      donde.append(n);
      n.classList.remove('mal');
      elegir(null);
      JUEGO.audio.sonar('encajar');
    };
    const canastas = [
      ['si', 'Es 1 entero'],
      ['no', 'No llega a 1'],
    ].map(([id, texto]) => {
      const dentro = el('div', { class: 'canasta-dentro' });
      return {
        id,
        dentro,
        nodo: el(
          'div',
          { class: 'canasta ' + id },
          el(
            'button',
            {
              type: 'button',
              class: 'canasta-titulo',
              onclick: () =>
                elegida ? poner(elegida, dentro) : JUEGO.ui.aviso('Primero toca una tarjeta.'),
            },
            texto,
          ),
          dentro,
        ),
      };
    });
    r.tarjetas.forEach((f) => {
      const n = el('button', { class: 'tarjeta', type: 'button' }, JUEGO.fraccionHTML(f));
      valores.set(n, frac.leer(f));
      bandeja.append(n);
      JUEGO.arrastrar(n, {
        alSoltar(x, y) {
          const c = canastas.find((c) => JUEGO.estaDentro(x, y, c.nodo, 6));
          poner(n, c ? c.dentro : bandeja);
        },
        alTocar() {
          if (n.parentNode !== bandeja) return poner(n, bandeja);
          elegir(elegida === n ? null : n);
          JUEGO.audio.sonar('boton');
        },
      });
    });
    return el(
      'div',
      { class: 'rompe clasificar' },
      bandeja,
      el(
        'div',
        { class: 'canastas' },
        canastas.map((c) => c.nodo),
      ),
      el(
        'button',
        {
          class: 'boton listo',
          type: 'button',
          onclick: () => {
            if (bandeja.children.length)
              return responder(false, null, 'Todavía hay tarjetas sin guardar.');
            const malas = canastas.flatMap((c) =>
              [...c.dentro.children].filter((n) => {
                const f = valores.get(n);
                return (f.n === f.d) !== (c.id === 'si');
              }),
            );
            if (!malas.length)
              return responder(
                true,
                null,
                '¡Muy bien! Es 1 entero cuando los dos números son iguales: están todas las partes.',
              );
            const f = valores.get(malas[0]);
            responder(
              false,
              null,
              f.n === f.d
                ? `Mira {${f.n}/${f.d}}: tiene ${f.n} partes de ${f.d}. ¿Le falta alguna?`
                : `Mira {${f.n}/${f.d}}: le ${f.d - f.n === 1 ? 'falta 1 parte' : `faltan ${f.d - f.n} partes`} para completar ${f.d}.`,
            );
            malas.forEach((n) => n.classList.add('mal'));
          },
        },
        'Listo',
      ),
    );
  };
}
