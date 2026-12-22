/* Mirar una figura y escribir su fracción. */
{
  const { el, retos } = JUEGO;

  retos.tipos.escribir = function (r, responder) {
    const d = r.figura.partes;
    const n =
      r.contar === 'blancas'
        ? d - retos.cuantasPintadas(r.figura)
        : retos.cuantasPintadas(r.figura);
    const palabra = r.contar === 'blancas' ? 'sin pintar' : 'pintadas';
    const valor = { arriba: 0, abajo: 1 };
    const tocado = { arriba: false, abajo: false };
    const numero = (cual, min, nombre) => {
      const cifra = el('output', { 'aria-label': nombre }, '?');
      const cambiar = (k) => {
        valor[cual] = tocado[cual] ? JUEGO.limitar(valor[cual] + k, min, 12) : 1;
        tocado[cual] = true;
        cifra.textContent = valor[cual];
        JUEGO.audio.sonar('boton');
      };
      return el(
        'div',
        { class: 'contador' },
        el(
          'button',
          { type: 'button', 'aria-label': `Restar 1: ${nombre}`, onclick: () => cambiar(-1) },
          '−',
        ),
        cifra,
        el(
          'button',
          { type: 'button', 'aria-label': `Sumar 1: ${nombre}`, onclick: () => cambiar(1) },
          '+',
        ),
      );
    };
    return el(
      'div',
      { class: 'rompe lectura' },
      el(
        'div',
        { class: 'lectura-mesa' },
        el('div', { class: 'figura-leer' }, JUEGO.figura(r.figura)),
        el(
          'div',
          { class: 'fraccion-grande' },
          numero('arriba', 0, 'número de arriba'),
          el('div', { class: 'raya' }),
          numero('abajo', 1, 'número de abajo'),
        ),
      ),
      retos.botonListo('Listo', () => {
        const a = valor.arriba;
        const b = valor.abajo;
        if (!tocado.arriba || !tocado.abajo)
          return responder(false, null, 'Elige los dos números con los botones + y −.');
        if (a === n && b === d)
          return responder(
            true,
            null,
            `¡Muy bien! Hay ${n} ${n === 1 ? palabra.replace('pintadas', 'pintada') : palabra} de ${d} partes iguales: {${n}/${d}}.`,
          );
        if (a === d && b === n)
          return responder(false, null, 'Los números están al revés. Abajo va el total de partes.');
        responder(
          false,
          null,
          b !== d
            ? 'Revisa el número de abajo: cuenta TODAS las partes iguales.'
            : `Revisa el número de arriba: cuenta solo las partes ${palabra}.`,
        );
      }),
    );
  };
}
