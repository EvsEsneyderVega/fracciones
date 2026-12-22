/* La Joya dentro de la mochila. */
{
  const { el, inventario } = JUEGO;

  inventario.lienzoJoya = function (tam) {
    const c = el('canvas', {
      width: tam * 2,
      height: tam * 2,
      class: 'joya',
      role: 'img',
      'aria-label': 'La Joya con los fragmentos recuperados',
    });
    JUEGO.dibujo.joya(c.getContext('2d'), tam, tam, tam * 0.92, {
      tengo: JUEGO.partida.fragmentos,
    });
    return c;
  };
  inventario.cuentaJoya = function () {
    const j = JUEGO.datos.joya;
    const n = JUEGO.partida.fragmentos.reduce((s, i) => s + j.fragmentos[i - 1], 0);
    return n ? `Tienes {${n}/${j.partes}} de la Joya` : 'Aún no tienes fragmentos';
  };
}
