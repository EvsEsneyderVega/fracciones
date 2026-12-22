/* Consultar y marcar lo que ya pasó. */
{
  const { guardado } = JUEGO;

  /* Ayudas para consultar y marcar lo que ya pasó */
  JUEGO.dificultad = () =>
    JUEGO.partida.dificultad in JUEGO.datos.dificultad
      ? JUEGO.partida.dificultad
      : JUEGO.datos.inicio.dificultad;
  JUEGO.avance = (isla = JUEGO.partida.isla) =>
    (JUEGO.partida.islas[isla] ??= { hechos: {}, pos: null });
  guardado.donde = (id) =>
    id.startsWith('tutorial:') ? JUEGO.partida.hechos : JUEGO.avance().hechos;
  JUEGO.hecho = (id) => !!guardado.donde(id)[id];
  JUEGO.marcar = (id) => {
    guardado.donde(id)[id] = true;
    guardado.guardar(false);
  };

  /* Una isla está completa cuando se abrió su cofre final */
  JUEGO.islaCompleta = (id) => {
    const cofre = Object.entries(JUEGO.datos.islas[id].entidades).find(([, e]) => e.final);
    return !!cofre && !!JUEGO.partida.islas[id]?.hechos['cofre:' + cofre[0]];
  };
}
