/* Cuentas con fracciones. Una fracción es { n, d }: número de arriba y de abajo. */
JUEGO.frac = {
  mcd(a, b) {
    return b ? this.mcd(b, a % b) : Math.abs(a);
  },
  leer(texto) {
    const [n, d] = String(texto).split('/').map(Number);
    return { n, d: d || 1 };
  },
  sumar(a, b) {
    const d = (a.d * b.d) / this.mcd(a.d, b.d);
    return { n: (a.n * d) / a.d + (b.n * d) / b.d, d };
  },
  restar(a, b) {
    return this.sumar(a, { n: -b.n, d: b.d });
  },
  simplificar(f) {
    const m = this.mcd(f.n, f.d) || 1;
    return { n: f.n / m, d: f.d / m };
  },
  escribir(f) {
    return f.d === 1 ? String(f.n) : f.n + '/' + f.d;
  },
  valor(f) {
    return f.n / f.d;
  },
  enPalabras(f) {
    const nombres = {
      2: 'medio',
      3: 'tercio',
      4: 'cuarto',
      5: 'quinto',
      6: 'sexto',
      7: 'séptimo',
      8: 'octavo',
      9: 'noveno',
      10: 'décimo',
      12: 'doceavo',
    };
    if (f.d === 1) return f.n + ' sobre 1';
    const base = nombres[f.d] || f.d + 'avo';
    return (f.n === 1 ? 'un ' : f.n + ' ') + base + (f.n === 1 ? '' : 's');
  },
};
