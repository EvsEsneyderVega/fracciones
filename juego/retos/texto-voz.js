/* Lo que se lee en voz alta de cada reto. */
{
  const { retos } = JUEGO;

  /* Lo que se lee en voz alta: la pregunta y, si son fracciones, las opciones */
  retos.textoVoz = function (r) {
    const o = r.tipo === 'elegirFraccion' ? r.opciones : r.tipo === 'completar' ? r.fichas : null;
    return (
      r.pregunta +
      (o
        ? ` ${r.tipo === 'completar' ? 'Las fichas son' : 'Las opciones son'}: ${o.map((f) => `{${f}}`).join(', ')}.`
        : '')
    );
  };
}
