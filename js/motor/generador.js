/* GENERADOR: inventa ejercicios para el taller. Todos tienen solución. */
JUEGO.generador = (() => {
  const entero = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const uno = l => l[entero(0, l.length - 1)];
  const revolver = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

  /* Parte un número en k sumandos de al menos 1: partir(5, 2) -> [2, 3] */
  function partir(n, k) {
    const cortes = revolver(Array.from({ length: n - 1 }, (_, i) => i + 1)).slice(0, k - 1).sort((a, b) => a - b);
    return [...cortes, n].map((c, i) => c - (cortes[i - 1] || 0));
  }

  const crear = {
    armar(nivel, conf) {
      const d = uno(conf.partes), meta = entero(Math.max(2, d - 3), d), buenas = partir(meta, Math.min(meta, nivel > 1 ? 3 : 2));
      const extra = Array.from({ length: 2 }, () => entero(1, Math.max(1, meta - 1)));
      return { objetivo: `${meta}/${d}`, piezas: revolver([...buenas, ...extra]).map(n => `${n}/${d}`),
        pregunta: `Junta piezas hasta llegar a {${meta}/${d}}.` };
    },
    quitar(nivel, conf) {
      const d = uno(conf.partes), inicio = entero(Math.max(3, d - 2), d), piezas = partir(inicio, Math.min(inicio, nivel > 1 ? 4 : 3));
      const quita = piezas.slice(0, entero(1, piezas.length - 1)).reduce((a, b) => a + b, 0);
      return { piezas: revolver(piezas).map(n => `${n}/${d}`), dejar: `${inicio - quita}/${d}`,
        pregunta: `Tienes {${inicio}/${d}}. Quita piezas hasta que queden {${inicio - quita}/${d}}.` };
    },
    completar(nivel, conf) {
      const d = uno(conf.partes), resta = Math.random() < .5, mayor = entero(3, d), a = entero(1, mayor - 1), b = mayor - a;
      const [x, y, z] = resta ? [mayor, a, b] : [a, b, mayor], op = [x, resta ? '−' : '+', y, '=', z];
      const huecos = nivel === 1 ? [uno([0, 2])] : nivel === 2 ? [0, 2] : [0, 2, 4];
      const fichas = huecos.map(i => op[i]), otras = revolver(Array.from({ length: d }, (_, i) => i + 1).filter(n => !fichas.includes(n)));
      while (fichas.length < 4 && otras.length) fichas.push(otras.pop());
      return { operacion: op.map((p, i) => huecos.includes(i) ? '?' : typeof p === 'number' ? `${p}/${d}` : p), fichas: revolver(fichas).map(n => `${n}/${d}`),
        pregunta: huecos.length > 1 ? `Completa la ${resta ? 'resta' : 'suma'} con las fichas.` : `¿Qué fracción falta en la ${resta ? 'resta' : 'suma'}?` };
    },
    mosaico(nivel, conf) {
      const [W, H, k] = uno(conf.tablas), dueno = Array(W * H).fill(-1);
      const vecinas = i => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [i % W + a, (i / W | 0) + b]).filter(([x, y]) => x >= 0 && x < W && y >= 0 && y < H).map(([x, y]) => y * W + x);
      revolver(dueno.map((_, i) => i)).slice(0, k).forEach((i, n) => { dueno[i] = n; });
      while (dueno.includes(-1)) { const i = uno(dueno.flatMap((v, j) => v < 0 && vecinas(j).some(q => dueno[q] >= 0) ? [j] : [])); dueno[i] = dueno[uno(vecinas(i).filter(q => dueno[q] >= 0))]; }
      const piezas = Array.from({ length: k }, (_, n) => {
        const c = dueno.flatMap((v, i) => v === n ? [[i % W, i / W | 0]] : []), x0 = Math.min(...c.map(p => p[0])), y0 = Math.min(...c.map(p => p[1])), x1 = Math.max(...c.map(p => p[0])), y1 = Math.max(...c.map(p => p[1]));
        return Array.from({ length: y1 - y0 + 1 }, (_, y) => Array.from({ length: x1 - x0 + 1 }, (_, x) => c.some(p => p[0] === x + x0 && p[1] === y + y0) ? 'X' : '.').join(''));
      });
      return { ancho: W, alto: H, piezas: revolver(piezas), pregunta: 'Encaja las piezas hasta llenar la tabla.' };
    }
  };
  return { crear: (tipo, nivel) => ({ tipo, ...crear[tipo](nivel, JUEGO.datos.taller.niveles[nivel - 1]) }) };
})();
