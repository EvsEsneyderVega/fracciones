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

  /* Figura con partes pintadas al azar. Siempre queda al menos una pintada y una sin pintar. */
  function figuraAzar(nivel, conf) {
    const d = uno(conf.partes), columnas = { 4: 2, 6: 3, 8: 4, 9: 3, 10: 5, 12: 4 }[d], forma = uno(columnas ? ['circulo', 'barra', 'cuadro'] : ['circulo', 'barra']);
    const n = entero(1, d - 1), orden = Array.from({ length: d }, (_, i) => i);
    return { forma, partes: d, columnas: forma === 'cuadro' ? columnas : undefined, pintadas: (nivel === 1 ? orden : revolver(orden)).slice(0, n).sort((a, b) => a - b) };
  }

  /* Dos fracciones distintas: con el mismo número de abajo, con el mismo de arriba, o cualquiera de los dos casos */
  function parDistinto(clase) {
    const modo = clase === 'mixto' ? uno(['abajo', 'arriba']) : clase;
    if (modo === 'abajo') { const d = uno([4, 5, 6, 8, 10]), [a, b] = revolver(Array.from({ length: d }, (_, i) => i + 1)); return [`${a}/${d}`, `${b}/${d}`]; }
    const n = entero(1, 3), [a, b] = revolver([2, 3, 4, 5, 6, 8, 10].filter(k => k > n)); return [`${n}/${a}`, `${n}/${b}`];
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
    escribir(nivel, conf) {
      const blancas = nivel > 1 && Math.random() < .35, figura = figuraAzar(nivel, conf);
      return { figura, contar: blancas ? 'blancas' : 'pintadas', pregunta: blancas ? '¿Qué fracción quedó SIN pintar?' : 'Escribe la fracción pintada.' };
    },
    parejas(nivel, conf) {
      const figuras = [], claves = new Set(), cuantas = nivel > 1 ? 4 : 3;
      while (figuras.length < cuantas) { const f = figuraAzar(nivel, { partes: [2, ...conf.partes, 6] }), k = f.pintadas.length + '/' + f.partes; if (!claves.has(k)) { claves.add(k); figuras.push(f); } }
      return { figuras, pregunta: 'Une cada figura con su fracción.' };
    },
    colorear(nivel, conf) {
      const f = figuraAzar(nivel, conf), d = f.partes, k = Math.min(nivel, d - 1), colores = revolver(['rojo', 'azul', 'amarillo', 'verde']).slice(0, k);
      const cuantos = partir(entero(k, Math.max(k, d - 1)), k), pedidos = colores.map((color, i) => ({ color, fraccion: `${cuantos[i]}/${d}` }));
      const partes = pedidos.map(p => `{${p.fraccion}} de ${p.color}`);
      return { forma: f.forma, partes: d, columnas: f.columnas, pedidos, pregunta: `Pinta ${partes.length > 1 ? partes.slice(0, -1).join(', ') + ' y ' + partes.at(-1) : partes[0]}.` };
    },
    clasificar(nivel, conf) {
      const total = nivel + 3, enteras = entero(2, total - 2), ds = revolver([2, 3, 4, 5, 6, 7, 8, 9, 10].slice(0, 4 + nivel * 2));
      const tarjetas = ds.slice(0, enteras).map(d => `${d}/${d}`), usadas = new Set(tarjetas);
      while (tarjetas.length < total) { const d = uno(ds), n = nivel > 1 && d > 2 ? entero(d - 2, d - 1) : entero(1, d - 1), f = `${n}/${d}`; if (!usadas.has(f)) { usadas.add(f); tarjetas.push(f); } }
      return { tarjetas: revolver(tarjetas), pregunta: '¿Cuáles son 1 entero y cuáles no llegan?' };
    },
    lunas(nivel, conf) {
      const lunas = new Map(), ds = [2, ...conf.partes, 6];       // cada luna con un valor distinto
      while (lunas.size < (nivel > 1 ? 4 : 3)) { const d = uno(ds), n = entero(1, d - 1); if (!lunas.has((n / d).toFixed(4))) lunas.set((n / d).toFixed(4), `${n}/${d}`); }
      return { lunas: [...lunas.values()], pregunta: 'Une cada luna con el pedazo que le falta para ser 1.' };
    },
    vaso(nivel, conf) {
      let d, a, b, usos, suma;
      do { d = uno(conf.partes); a = entero(1, 2); b = entero(a + 1, a + 2); usos = entero(2, nivel + 1); suma = Array.from({ length: usos }, () => uno([a, b])).reduce((x, y) => x + y, 0); } while (suma > d || b >= d);
      const exacto = nivel > 1;
      return { inicio: `${d - suma}/${d}`, jarras: [`${a}/${d}`, `${b}/${d}`], usos: exacto ? usos : undefined, pregunta: exacto ? `Llena el vaso hasta 1 con exactamente ${usos} jarras.` : 'Llena el vaso justo hasta 1.' };
    },
    comparar(nivel, conf) {
      if (nivel > 1 && Math.random() < .12) { const [d, k] = revolver([2, 3, 4, 5, 6, 8]); return { a: `${d}/${d}`, b: `${k}/${k}`, pregunta: '¿Cuál pesa más? Elige el signo.' }; }
      const [a, b] = parDistinto(nivel === 1 ? 'abajo' : nivel === 2 ? 'arriba' : 'mixto');
      return { a, b, figuras: nivel < 3, pregunta: '¿Cuál pesa más? Elige el signo.' };
    },
    ordenar(nivel, conf) {
      const cuantas = nivel > 2 ? 4 : 3, abajo = nivel === 1 || (nivel > 2 && Math.random() < .5), d = uno(conf.partes.filter(x => x >= cuantas)), n = entero(1, 3);
      const fracciones = abajo ? revolver(Array.from({ length: d }, (_, i) => i + 1)).slice(0, cuantas).map(k => `${k}/${d}`) : revolver([2, 3, 4, 5, 6, 8, 9, 10].filter(k => k > n)).slice(0, cuantas).map(k => `${n}/${k}`);
      return { fracciones, figuras: nivel < 3, pregunta: 'Ordena de menor a mayor.' };
    },
    recta(nivel, conf) {
      const d = uno(conf.partes), cuantas = nivel > 2 ? 3 : 2;
      return { partes: d, fracciones: revolver(Array.from({ length: d }, (_, i) => i + 1)).slice(0, cuantas).map(k => `${k}/${d}`), pregunta: 'Ubica cada fracción en la recta.' };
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
  return { parDistinto, crear: (tipo, nivel) => ({ tipo, ...crear[tipo](nivel, JUEGO.datos.taller.niveles[nivel - 1]) }) };
})();
