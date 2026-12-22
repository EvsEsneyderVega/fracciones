/* Ubicar fracciones entre 0 y 1. */
{
  const { el, frac, retos } = JUEGO;

  retos.tipos.recta = function (r, responder) {
    const d = r.partes;
    const puestas = {};
    const colores = ['#ff8f5a', '#4cc9d8', '#c26be8', '#7ed36b'];
    let actual = r.fracciones[0];
    const marcas = Array.from({ length: d + 1 }, (_, i) =>
      el(
        'button',
        {
          type: 'button',
          class: 'marca-recta',
          style: `left:${(i / d) * 100}%`,
          'aria-label': `Marca ${i} de ${d}`,
          onclick: () => poner(i),
        },
        el('span', { class: 'raya-recta' }),
        el('span', { class: 'bandera' }),
      ),
    );
    const linea = el(
      'div',
      { class: 'recta' },
      marcas,
      el('span', { class: 'extremo' }, '0'),
      el('span', { class: 'extremo uno' }, '1'),
    );
    const cartas = r.fracciones.map((f, i) =>
      el(
        'button',
        {
          class: 'tarro',
          type: 'button',
          style: `--tinte:${colores[i]}`,
          onclick: () => {
            actual = f;
            pintar();
            JUEGO.audio.sonar('boton');
          },
        },
        el('span', { class: 'gota-color', style: `background:${colores[i]}` }),
        JUEGO.fraccionHTML(f),
      ),
    );
    function poner(i) {
      for (const f in puestas) if (puestas[f] === i) delete puestas[f];
      puestas[actual] = i;
      JUEGO.audio.sonar('encajar');
      actual = r.fracciones.find((f) => !(f in puestas)) || actual;
      pintar();
    }
    function pintar() {
      cartas.forEach((c, i) => c.setAttribute('aria-pressed', String(r.fracciones[i] === actual)));
      marcas.forEach((m, i) => {
        const f = r.fracciones.find((f) => puestas[f] === i);
        const b = m.querySelector('.bandera');
        m.classList.toggle('con', !!f);
        b.replaceChildren(...(f ? [JUEGO.fraccionHTML(f)] : []));
        b.style.background = f ? colores[r.fracciones.indexOf(f)] : '';
      });
    }
    pintar();
    return el(
      'div',
      { class: 'rompe' },
      linea,
      el('div', { class: 'tarros en-fila' }, cartas),
      retos.botonListo('Listo', () => {
        if (r.fracciones.some((f) => !(f in puestas)))
          return responder(false, null, 'Elige una fracción y toca su lugar en la recta.');
        const mala = r.fracciones.find((f) => puestas[f] !== frac.leer(f).n);
        if (mala) {
          const n = frac.leer(mala).n;
          return responder(
            false,
            null,
            `Revisa {${mala}}: desde 0, ${n === 1 ? 'es 1 salto' : `son ${n} saltos`} de {1/${d}}.`,
          );
        }
        const orden = [...r.fracciones].sort((a, b) => retos.valorDe(b) - retos.valorDe(a));
        responder(
          true,
          null,
          `¡Muy bien! La mayor es {${orden[0]}}: está más cerca de 1.`.replace(
            'está más cerca de 1',
            retos.valorDe(orden[0]) === 1 ? 'llega hasta 1' : 'está más a la derecha',
          ),
        );
      }),
    );
  };
}
