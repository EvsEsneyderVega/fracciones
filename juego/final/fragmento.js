/* Qué fragmento de la Joya se gana en la isla actual: el del cofre que dice "final". */
JUEGO.final.fragmentoDeLaIsla = function () {
  const { entidades } = JUEGO.datos.islas[JUEGO.partida.isla];
  return Object.values(entidades).find((e) => e.final).recompensa.fragmento;
};
