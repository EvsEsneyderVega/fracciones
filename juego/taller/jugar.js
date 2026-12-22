/* Una ronda de ejercicios. */
{
  const { taller } = JUEGO;

  taller.jugar = function (id) {
    const antes = taller.nivel(id);
    JUEGO.retos.abrir(
      Array.from({ length: JUEGO.datos.taller.porRonda }, () => () => taller.nuevo(id)),
      () => taller.terminar(id, antes),
      {
        titulo: 'Taller: ' + JUEGO.datos.taller.juegos[id].nombre,
        alResolver() {
          JUEGO.partida.taller[id] = taller.resueltos(id) + 1;
          JUEGO.guardado.guardar(false);
        },
      },
    );
  };
}
