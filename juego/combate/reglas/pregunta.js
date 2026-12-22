/* Inventa las dos fracciones que hay que comparar. */
{
  const { combate, pelea } = JUEGO;

  combate.nuevoPar = function () {
    const { enemigo } = pelea;
    const antes = String(enemigo.par);
    do enemigo.par = JUEGO.generador.parDistinto(pelea.ficha.pares);
    while (String(enemigo.par) === antes);
    combate.escribirBotones();
  };
}
