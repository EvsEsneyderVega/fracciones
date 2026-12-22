/* Ejercicios resueltos y nivel de cada juego. */
{
  const { taller } = JUEGO;

  taller.resueltos = (id) => JUEGO.partida.taller[id] || 0;
  taller.nivel = (id) =>
    Math.min(
      JUEGO.datos.taller.niveles.length,
      1 + Math.floor(taller.resueltos(id) / JUEGO.datos.taller.subirCada),
    );
}
