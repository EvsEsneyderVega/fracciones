/* Explica con palabras por qué una fracción es mayor que otra. */
{
  const { frac, retos } = JUEGO;

  JUEGO.explicarMayor = function (a, b) {
    if (Math.abs(retos.valorDe(a) - retos.valorDe(b)) < 1e-9)
      return frac.leer(a).n === frac.leer(a).d
        ? `{${a}} y {${b}} valen lo mismo: las dos son 1 entero.`
        : `{${a}} y {${b}} valen lo mismo.`;
    const [M, m] = retos.valorDe(a) > retos.valorDe(b) ? [a, b] : [b, a];
    const x = frac.leer(M);
    const y = frac.leer(m);
    if (x.d === y.d) return `{${M}} es mayor que {${m}}: las partes miden igual y tiene más.`;
    if (x.n === y.n)
      return `{${M}} es mayor que {${m}}: ${x.n === 1 ? 'su parte es más grande' : 'sus partes son más grandes'}, porque el entero se partió en menos.`;
    return `{${M}} es mayor que {${m}}.`;
  };
}
