/* Cuánto de una llave se ha reunido. */
{
  const { el, frac, inventario } = JUEGO;

  inventario.usadaLlave = function (id) {
    const isla = JUEGO.datos.islas[JUEGO.partida.isla];
    return Object.entries(isla.entidades).some(
      ([k, e]) => e.llave === id && JUEGO.hecho('cofre:' + k),
    );
  };

  /* Barra que muestra cuánto de la llave tienes. Mide 1 llave entera. */
  inventario.barraLlave = function (id) {
    const l = JUEGO.datos.llaves[id];
    const p = JUEGO.partida;
    const usada = inventario.usadaLlave(id);
    const barra = el('div', { class: 'barra-llave' });
    Object.entries(l.piezas).forEach(([k, f]) => {
      const mia = usada || p.piezas.includes(k);
      barra.append(
        el(
          'span',
          {
            class: mia ? 'mia' : '',
            style: `flex:${frac.valor(frac.leer(f))};${mia ? 'background:' + l.color : ''}`,
          },
          mia ? JUEGO.fraccionHTML(f) : '?',
        ),
      );
    });
    return el(
      'div',
      { class: 'llave-fila' },
      el('span', {}, l.nombre + (usada ? ' (usada)' : '')),
      barra,
    );
  };
}
