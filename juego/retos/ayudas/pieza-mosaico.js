/* Una pieza del mosaico. filas: ['XX', 'X.'] donde X es una casilla llena.
   Devuelve { nodo, celdas: [[x, y]...], n: cuántas casillas ocupa, puesta } */
{
  const { el, frac, retos } = JUEGO;

  const leerCeldas = (filas) =>
    filas.flatMap((fila, y) => [...fila].flatMap((letra, x) => (letra === 'X' ? [[x, y]] : [])));

  retos.piezaMosaico = function (filas, total, tinte) {
    const celdas = leerCeldas(filas);
    const n = celdas.length;
    const ancho = Math.max(...filas.map((fila) => fila.length));
    const cuadros = celdas.map(([x, y], i) =>
      el('span', { style: `--x:${x};--y:${y}` }, i === 0 && JUEGO.fraccionHTML(`${n}/${total}`)),
    );
    const nodo = el(
      'div',
      {
        class: 'figura-pieza',
        role: 'button',
        tabindex: 0,
        'aria-label': `Pieza de ${frac.enPalabras({ n, d: total })}`,
        style: `--w:${ancho};--h:${filas.length};--tinte:${tinte}`,
      },
      cuadros,
    );
    return { nodo, celdas, n, puesta: false };
  };
}
