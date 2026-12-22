/* Las casillas con los objetos y, debajo, la explicación del que está elegido. */
{
  const { el, inventario } = JUEGO;

  const CASILLAS = 8;

  function casilla(id, alTocar) {
    const cantidad = JUEGO.partida.inventario[id];
    return el(
      'button',
      {
        type: 'button',
        'data-id': id,
        'aria-label': JUEGO.datos.objetos[id].nombre,
        onclick: () => {
          JUEGO.audio.sonar('boton');
          alTocar(id);
        },
      },
      inventario.icono(id),
      cantidad > 1 && el('span', { class: 'cantidad' }, '×' + cantidad),
    );
  }

  const vacias = (n) =>
    Array.from({ length: Math.max(0, n) }, () => el('span', { class: 'vacia' }));

  const queTengo = () =>
    Object.keys(JUEGO.partida.inventario).filter(
      (id) => JUEGO.partida.inventario[id] > 0 && JUEGO.datos.objetos[id],
    );

  inventario.objetos = function () {
    const casillas = el('div', { class: 'casillas' });
    const detalle = el('div', { class: 'detalle', 'aria-live': 'polite' });

    function elegir(id) {
      for (const b of casillas.querySelectorAll('button'))
        b.classList.toggle('elegida', b.dataset.id === id);
      detalle.replaceChildren(...inventario.detalle(id, () => usar(id)));
    }

    function pintar(elegido) {
      const ids = queTengo();
      casillas.replaceChildren(
        ...ids.map((id) => casilla(id, elegir)),
        ...vacias(CASILLAS - ids.length),
      );
      elegir(ids.includes(elegido) ? elegido : ids[0]);
    }

    function usar(id) {
      inventario.usar(id);
      pintar(id);
    }

    return { vista: el('div', { class: 'mochila-objetos' }, casillas, detalle), pintar };
  };
}
