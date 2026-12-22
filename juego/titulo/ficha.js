/* Un espacio de guardado: vacío o con una partida. */
{
  const { boton, botonSuave, el, titulo } = JUEGO;

  const ficha = (informacion, botones) =>
    el(
      'li',
      { class: 'espacio' },
      el('div', {}, ...informacion),
      el('div', { class: 'fila' }, ...botones),
    );

  const vacia = (n) =>
    ficha(
      [el('strong', {}, 'Espacio ' + n), el('span', {}, 'Vacío')],
      [
        boton('Nueva partida', () => titulo.elegirHeroe(n)),
        botonSuave('Cargar archivo', () => JUEGO.guardado.importar(n, () => JUEGO.ir('isla'))),
      ],
    );

  /* "3/12 de la Joya, 25 min" */
  function avance({ fragmentos, segundos }) {
    const { joya } = JUEGO.datos;
    const partes = fragmentos.reduce((s, i) => s + (joya.fragmentos[i - 1] || 0), 0);
    const minutos = Math.max(1, Math.round(segundos / 60));
    return el(
      'span',
      {},
      partes ? JUEGO.fraccionHTML(`${partes}/${joya.partes}`) : 'Sin fragmentos',
      partes ? ' de la Joya' : '',
      `, ${minutos} min`,
    );
  }

  function continuar(partida) {
    if (JUEGO.entrada.tactil) JUEGO.menu.completa(true);
    JUEGO.partida = partida;
    JUEGO.ir('isla');
  }

  function borrar(n, nombre) {
    const pregunta = `¿Borrar la partida de ${nombre}? No se puede recuperar.`;
    JUEGO.ui.confirmar('Borrar partida', pregunta, 'Borrar', () => {
      JUEGO.guardado.borrar(n);
      JUEGO.ir('titulo');
    });
  }

  titulo.ficha = function (n) {
    const partida = JUEGO.guardado.leer(n);
    if (!partida) return vacia(n);
    const nombre = JUEGO.datos.textos.heroes[partida.heroe];
    return ficha(
      [el('strong', {}, nombre), avance(partida)],
      [boton('Continuar', () => continuar(partida)), botonSuave('Borrar', () => borrar(n, nombre))],
    );
  };
}
