/* Pintar partes con uno o varios colores. */
{
  const { el, frac, retos } = JUEGO;

  retos.tipos.colorear = function (r, responder) {
    let color = r.pedidos[0].color;
    const pintura = Array(r.partes).fill(null);
    const figura = JUEGO.figura({ forma: r.forma, partes: r.partes, columnas: r.columnas });
    figura.setAttribute('aria-hidden', 'false');
    const partes = [...figura.children];
    partes.forEach((p, i) => {
      p.setAttribute('tabindex', '0');
      p.setAttribute('role', 'button');
      const nombrar = () =>
        p.setAttribute('aria-label', `Parte ${i + 1}: ${pintura[i] || 'sin pintar'}`);
      const f = () => {
        pintura[i] = pintura[i] === color ? null : color;
        p.style.fill = pintura[i] ? retos.COLORES[pintura[i]] : '';
        JUEGO.audio.sonar('encajar');
        nombrar();
      };
      nombrar();
      p.addEventListener('click', f);
      p.addEventListener('keydown', (e) => {
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          if (!e.repeat) f();
        }
      });
    });
    const tarros = r.pedidos.map((q) =>
      el(
        'button',
        {
          class: 'tarro',
          type: 'button',
          'aria-pressed': String(q.color === color),
          onclick: (e) => {
            color = q.color;
            tarros.forEach((t) => t.setAttribute('aria-pressed', String(t === e.currentTarget)));
            JUEGO.audio.sonar('boton');
          },
        },
        el('span', { class: 'gota-color', style: `background:${retos.COLORES[q.color]}` }),
        q.color,
        JUEGO.fraccionHTML(q.fraccion),
      ),
    );
    return el(
      'div',
      { class: 'rompe lectura' },
      el(
        'div',
        { class: 'lectura-mesa' },
        el('div', { class: 'figura-leer tocable' }, figura),
        el('div', { class: 'tarros' }, tarros),
      ),
      retos.botonListo('Listo', () => {
        for (const q of r.pedidos) {
          const quiero = frac.leer(q.fraccion);
          const n = pintura.filter((p) => p === q.color).length;
          if (n !== quiero.n)
            return responder(
              false,
              null,
              n
                ? `De ${q.color} pintaste {${n}/${quiero.d}}, y deben ser {${q.fraccion}}.`
                : `Todavía no pintas nada de ${q.color}. Deben ser {${q.fraccion}}.`,
            );
        }
        responder(
          true,
          null,
          `¡Muy bien! ${r.pedidos.map((q) => `{${q.fraccion}} de ${q.color}`).join(', ')}.`,
        );
      }),
    );
  };
}
