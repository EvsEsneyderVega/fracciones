/* Convierte partidas de versiones anteriores. */
{
  const { guardado } = JUEGO;

  /* Las partidas de la primera versión tenían un solo avance: se convierten sin perder nada */
  guardado.actualizar = function (p) {
    if (p?.version !== 1 || typeof p.hechos !== 'object' || !p.hechos) return p;
    const generales = {};
    const deIsla = {};
    for (const k in p.hechos) (k.startsWith('tutorial:') ? generales : deIsla)[k] = p.hechos[k];
    const { pos, ...resto } = p;
    return {
      ...resto,
      version: 2,
      hechos: generales,
      islas: { [p.isla]: { hechos: deIsla, pos: pos || null } },
      taller: {},
    };
  };
}
