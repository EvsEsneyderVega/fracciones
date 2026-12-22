/* Escribe el valor de los rayos en los botones táctiles. */
{
  const { combate, frac } = JUEGO;

  // isla 4: se dispara la fracción que piden
  combate.escribirBotones = function () {
    for (const b of [1, 2])
      document
        .querySelector(`#tactil [data-accion='ataque${b}']`)
        .replaceChildren(JUEGO.fraccionHTML(frac.escribir(combate.valorRayo(b))));
  };
}
