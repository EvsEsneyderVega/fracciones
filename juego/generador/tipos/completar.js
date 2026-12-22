/* Inventa un ejercicio de "completar". Siempre tiene solución. */
{
  const { azar, generador } = JUEGO;

  generador.tipos.completar = function (nivel, conf) {
    const d = azar.uno(conf.partes);
    const resta = Math.random() < 0.5;
    const mayor = azar.entero(3, d);
    const a = azar.entero(1, mayor - 1);
    const b = mayor - a;
    const [x, y, z] = resta ? [mayor, a, b] : [a, b, mayor];
    const op = [x, resta ? '−' : '+', y, '=', z];
    const huecos = nivel === 1 ? [azar.uno([0, 2])] : nivel === 2 ? [0, 2] : [0, 2, 4];
    const fichas = huecos.map((i) => op[i]);
    const otras = azar.revolver(
      Array.from({ length: d }, (_, i) => i + 1).filter((n) => !fichas.includes(n)),
    );
    while (fichas.length < 4 && otras.length) fichas.push(otras.pop());
    return {
      operacion: op.map((p, i) =>
        huecos.includes(i) ? '?' : typeof p === 'number' ? `${p}/${d}` : p,
      ),
      fichas: azar.revolver(fichas).map((n) => `${n}/${d}`),
      pregunta:
        huecos.length > 1
          ? `Completa la ${resta ? 'resta' : 'suma'} con las fichas.`
          : `¿Qué fracción falta en la ${resta ? 'resta' : 'suma'}?`,
    };
  };
}
