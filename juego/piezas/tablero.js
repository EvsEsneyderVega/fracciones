/* Un molde donde se juntan piezas y una bandeja con las que sobran.
   piezas: ['1/4', '2/4']   puestas: true si empiezan en el molde
   zona(): el elemento donde se sueltan   maximo: cuánto cabe en el molde
   alCambiar(): se llama al mover una pieza   alLleno(): cuando no cabe */
JUEGO.tableroPiezas = function ({
  piezas,
  puestas = false,
  zona,
  maximo = Infinity,
  alCambiar,
  alLleno,
}) {
  const { el } = JUEGO,
    F = JUEGO.frac,
    valor = (f) => F.valor(F.leer(f));
  const molde = el('div', { class: 'molde' }),
    bandeja = el('div', { class: 'bandeja' }),
    textos = new Map();
  let quieto = false;
  const lista = (nodo) => [...nodo.children].map((n) => textos.get(n));
  const suma = (nodo) => lista(nodo).reduce((s, f) => F.sumar(s, F.leer(f)), { n: 0, d: 1 });

  function pasar(n, alMolde) {
    if (alMolde && F.valor(suma(molde)) + valor(textos.get(n)) > maximo + 1e-9) {
      JUEGO.audio.sonar('error');
      return alLleno?.();
    }
    const foco = document.activeElement === n;
    (alMolde ? molde : bandeja).append(n);
    if (foco) n.focus({ preventScroll: true });
    JUEGO.audio.sonar('encajar');
    alCambiar();
  }
  piezas.forEach((f) => {
    const n = el(
      'button',
      { class: 'pieza', type: 'button', style: `--v:${valor(f)}` },
      JUEGO.fraccionHTML(f),
    );
    textos.set(n, f);
    (puestas ? molde : bandeja).append(n);
    JUEGO.arrastrar(n, {
      activo: () => !quieto,
      alSoltar: (x, y) => {
        const dentro = JUEGO.estaDentro(x, y, zona());
        if (dentro !== (n.parentNode === molde)) pasar(n, dentro);
      },
      alTocar: () => pasar(n, n.parentNode !== molde),
    });
  });
  return {
    molde,
    bandeja,
    enMolde: () => lista(molde),
    enBandeja: () => lista(bandeja),
    suma: () => suma(molde),
    bloquear() {
      quieto = true;
      molde.inert = bandeja.inert = true;
    },
  };
};
