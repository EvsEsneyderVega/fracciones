/* La vida del enemigo: una barra partida en partes iguales, con su fracción al lado. */
{
  const { color, combate, dibujo, pelea } = JUEGO;

  const ANCHO = 210;
  const ALTO = 20;
  const Y = 24;

  dibujo.combate.barraVida = function (c, centro) {
    const { max, vida } = pelea.enemigo;
    const llenar = combate.hayQueLlenar();
    const pintadas = llenar ? max - vida : vida;
    const lleno = llenar ? '#4cc9d8' : '#ff5d73';
    const x0 = centro - ANCHO / 2;
    for (let i = 0; i < max; i++) {
      const relleno = i < pintadas ? lleno : '#fff4d9';
      dibujo.caja(c, x0 + (i * ANCHO) / max, Y, ANCHO / max, ALTO, 0, relleno, color.linea, 2);
    }
    const fraccion = { n: pintadas, d: pelea.partes };
    dibujo.fraccion(c, fraccion, x0 + ANCHO + 22, Y + ALTO / 2, { tam: 16 });
  };
}
