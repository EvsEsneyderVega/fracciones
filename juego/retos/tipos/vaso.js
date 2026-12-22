/* Echar jarras hasta llenar justo hasta 1. */
{
  const { botonSuave, el, frac, retos } = JUEGO;

  retos.tipos.vaso = function (r, responder) {
    const inicio = frac.leer(r.inicio);
    const d = inicio.d;
    const jarras = r.jarras.map(frac.leer);
    let echadas = [];
    const agua = el('div', { class: 'agua' });
    const cuenta = el('p', { class: 'cuenta', 'aria-live': 'polite' });
    const usadas = el('p', { class: 'rotulo-vaso' });
    const total = () => echadas.reduce((s, n) => s + n, inicio.n);
    const vaso = el(
      'div',
      { class: 'vaso' },
      agua,
      el(
        'div',
        { class: 'marcas', 'aria-hidden': 'true' },
        Array.from({ length: d }, () => el('span')),
      ),
      el('span', { class: 'tope', 'aria-hidden': 'true' }, '1'),
    );
    function pintar() {
      const n = total();
      agua.style.height = Math.min(100, (n / d) * 100) + '%';
      cuenta.replaceChildren(
        ...JUEGO.operacionHTML([
          r.inicio,
          ...echadas.flatMap((k) => ['+', `${k}/${d}`]),
          ...(echadas.length ? ['=', `${n}/${d}`] : []),
          ...(n === d ? ['=', '1'] : []),
        ]),
      );
      usadas.textContent = r.usos
        ? `Jarras: ${echadas.length} de ${r.usos}`
        : `Jarras: ${echadas.length}`;
    }
    function vaciar() {
      echadas = [];
      pintar();
    }
    function echar(k) {
      echadas.push(k);
      JUEGO.audio.sonar('encajar');
      const n = total();
      pintar();
      const operacion =
        `{${r.inicio}} + ` + echadas.map((x) => `{${x}/${d}}`).join(' + ') + ` = {${n}/${d}}`;
      if (n > d) {
        vaso.classList.add('derrama');
        setTimeout(() => vaso.classList.remove('derrama'), 600);
        const antes = d - (n - k);
        responder(
          false,
          null,
          `¡Se derramó! Solo faltaba {${antes}/${d}} y echaste {${k}/${d}}. Empieza otra vez.`,
        );
        return vaciar();
      }
      if (r.usos && n === d && echadas.length !== r.usos) {
        responder(
          false,
          null,
          `Llegaste a 1, pero con ${echadas.length} ${echadas.length === 1 ? 'jarra' : 'jarras'}. Hazlo con ${r.usos}.`,
        );
        return vaciar();
      }
      if (r.usos && n < d && echadas.length >= r.usos) {
        responder(
          false,
          null,
          `${operacion}. Ya usaste las ${r.usos} jarras y falta {${d - n}/${d}}. Prueba otra combinación.`,
        );
        return vaciar();
      }
      if (n === d) responder(true, null, `¡Lleno! ${operacion}, que es 1.`);
    }
    pintar();
    return el(
      'div',
      { class: 'rompe' },
      el(
        'div',
        { class: 'lectura-mesa' },
        vaso,
        el(
          'div',
          { class: 'jarras' },
          usadas,
          jarras.map((j) =>
            el(
              'button',
              {
                class: 'tarro',
                type: 'button',
                'aria-label': 'Echar ' + frac.enPalabras(j),
                onclick: () => echar(j.n),
              },
              el('span', { class: 'jarra', 'aria-hidden': 'true' }),
              'Echar',
              JUEGO.fraccionHTML(`${j.n}/${j.d}`),
            ),
          ),
          botonSuave('Empezar otra vez', vaciar),
        ),
      ),
      cuenta,
    );
  };
}
