/* ============================================================
   TALLER: práctica sin límite. Los ejercicios se inventan solos
   (cada fórmula está en juego/generador/tipos).

   porRonda     cuántos ejercicios tiene cada ronda
   subirCada    ejercicios resueltos para subir de nivel
   partes       en cuántas partes se divide el entero, por nivel
   tablas       tamaño de los mosaicos por nivel: [ancho, alto, piezas]
   ============================================================ */
JUEGO.datos.taller = {
  nombre: 'Taller de fracciones',
  porRonda: 3,
  subirCada: 4,
  premio: { objeto: 'mediaManzana', cantidad: 1 },
  premioMaximo: 6,                 // si ya tienes esta cantidad, no se da más
  niveles: [
    { partes: [3, 4],     tablas: [[3, 2, 2], [4, 2, 3]] },
    { partes: [5, 6],     tablas: [[4, 2, 3], [3, 3, 3]] },
    { partes: [6, 8, 10], tablas: [[4, 3, 4], [5, 2, 4]] }
  ],
  juegosIniciales: ['sumas', 'restas', 'completa', 'mosaico'],     // si el taller del mapa no dice cuáles
  juegos: {
    leer:     { nombre: 'Leer',      tipo: 'escribir',  texto: 'Mira la figura y escribe su fracción.' },
    parejas:  { nombre: 'Parejas',   tipo: 'parejas',   texto: 'Une cada figura con su fracción.' },
    colorear: { nombre: 'Colorear',  tipo: 'colorear',  texto: 'Pinta las fracciones que te piden.' },
    clasificar: { nombre: '¿Es entero?', tipo: 'clasificar', texto: 'Separa las que son 1 entero.' },
    lunas:    { nombre: 'Lunas',     tipo: 'lunas',      texto: 'Encuentra el pedazo que falta para 1.' },
    vaso:     { nombre: 'Vasos',     tipo: 'vaso',       texto: 'Llena el vaso justo hasta 1.' },
    comparar: { nombre: 'Balanza',   tipo: 'comparar',   texto: 'Elige el signo: menor, igual o mayor.' },
    ordenar:  { nombre: 'Ordenar',   tipo: 'ordenar',    texto: 'Pon las fracciones de menor a mayor.' },
    recta:    { nombre: 'Recta',     tipo: 'recta',      texto: 'Ubica cada fracción entre 0 y 1.' },
    sumas:    { nombre: 'Sumas',     tipo: 'armar',     texto: 'Junta piezas hasta llegar a la fracción.' },
    restas:   { nombre: 'Restas',    tipo: 'quitar',    texto: 'Quita piezas hasta dejar la fracción.' },
    completa: { nombre: 'Completar', tipo: 'completar', texto: 'Descubre qué fracciones faltan.' },
    mosaico:  { nombre: 'Mosaico',   tipo: 'mosaico',   texto: 'Encaja las figuras y forma 1 entero.' }
  }
};
