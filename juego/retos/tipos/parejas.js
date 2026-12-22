/* Unir cada figura con su fracción. */
{
  const { frac, retos } = JUEGO;

  retos.tipos.parejas = function (r, responder) {
    const clave = (f) => `${retos.cuantasPintadas(f)}/${f.partes}`;
    return JUEGO.retos.emparejar(
      r.figuras.map((f) => ({
        clave: clave(f),
        izquierda: JUEGO.figura(f),
        derecha: JUEGO.fraccionHTML(clave(f)),
        nombre: frac.enPalabras(frac.leer(clave(f))),
        error: `No son pareja: esa figura tiene ${retos.cuantasPintadas(f)} ${retos.cuantasPintadas(f) === 1 ? 'parte pintada' : 'partes pintadas'} de ${f.partes}.`,
      })),
      responder,
      '¡Muy bien! Encontraste todas las parejas.',
    );
  };
}
