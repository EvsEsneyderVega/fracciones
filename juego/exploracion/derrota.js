/* Al perder un combate: se vuelve a la fogata con los corazones llenos. */
{
  const { exploracion, mundo } = JUEGO;

  exploracion.volverAFogata = function () {
    const fogata = mundo.cosas.find((e) => e.tipo === 'fogata');
    JUEGO.avance().pos = { x: fogata.x, y: fogata.y + 26 };
    JUEGO.partida.vida = JUEGO.partida.corazones;
  };

  /* Si se pierde dos veces seguidas con el mismo rival, se recuerda que hay niveles de dificultad */
  exploracion.contarDerrota = function (rival) {
    const { derrota, consejoDificultad } = JUEGO.datos.textos;
    mundo.derrotas = mundo.ultimoRival === rival ? mundo.derrotas + 1 : 1;
    mundo.ultimoRival = rival;
    const aconsejar = mundo.derrotas > 1 && JUEGO.dificultad() !== 'facil';
    JUEGO.ui.dialogo(null, aconsejar ? [derrota, consejoDificultad] : [derrota]);
  };
}
