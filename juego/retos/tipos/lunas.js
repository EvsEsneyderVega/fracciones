/* Unir cada luna con el pedazo que le falta. */
{
  const { el, frac, retos } = JUEGO;

  retos.tipos.lunas = function (r, responder) {
    return JUEGO.retos.emparejar(
      r.lunas.map((t) => {
        const f = frac.leer(t);
        const falta = `${f.d - f.n}/${f.d}`;
        const pedazo = JUEGO.figura({
          forma: 'circulo',
          partes: f.d,
          pintadas: Array.from({ length: f.d - f.n }, (_, i) => f.n + i),
        });
        pedazo.classList.add('pedazo');
        const luna = JUEGO.figura({ forma: 'circulo', partes: f.d, pintadas: f.n });
        luna.classList.add('luna');
        return {
          clave: falta,
          izquierda: [luna, JUEGO.fraccionHTML(t)],
          derecha: [pedazo, JUEGO.fraccionHTML(falta)],
          nombre: frac.enPalabras(frac.leer(falta)),
          error: `A {${t}} le ${f.d - f.n === 1 ? 'falta 1 parte' : `faltan ${f.d - f.n} partes`} de ${f.d} para ser 1.`,
          alUnir: (b) => {
            luna.querySelectorAll('*').forEach((p) => p.classList.add('pintada'));
            b.querySelector('.fraccion').replaceWith(
              el('span', { class: 'es-uno' }, JUEGO.fraccionHTML(`${f.d}/${f.d}`), ' = 1'),
            );
          },
        };
      }),
      responder,
      '¡Muy bien! Todas las lunas están enteras: cada una es 1.',
    );
  };
}
