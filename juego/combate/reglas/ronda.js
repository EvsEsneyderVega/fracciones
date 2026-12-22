/* Prepara una ronda: vida, partes y figura. */
{
  const { combate, frac, pelea } = JUEGO;

  combate.empezarRonda = function (n) {
    const { enemigo } = pelea;
    pelea.ronda = n;
    enemigo.escudo = 0;
    if (n) pelea.ficha.velocidad *= 1.08;
    const v = frac.leer(pelea.ficha.vida[n]);
    pelea.partes = v.d;
    enemigo.max = Math.max(v.n, v.d);
    enemigo.vida = combate.hayQueLlenar() ? enemigo.max - v.n : v.n; // lo que falta quitar (o llenar)
    enemigo.orden = Array.from({ length: Math.max(v.n, v.d) }, (_, i) => [Math.random(), i])
      .sort((a, b) => a[0] - b[0])
      .map((x) => x[1]); // qué partes se ven pintadas
    combate.hayQueComparar() ? combate.nuevoPar() : combate.escribirBotones();
  };
}
