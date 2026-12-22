/* ============================================================
   TALLER: práctica sin límite. Los ejercicios se inventan solos
   (la fórmula está en js/motor/generador.js).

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
  juegos: {
    sumas:    { nombre: 'Sumas',     tipo: 'armar',     texto: 'Junta piezas hasta llegar a la fracción.' },
    restas:   { nombre: 'Restas',    tipo: 'quitar',    texto: 'Quita piezas hasta dejar la fracción.' },
    completa: { nombre: 'Completar', tipo: 'completar', texto: 'Descubre qué fracciones faltan.' },
    mosaico:  { nombre: 'Mosaico',   tipo: 'mosaico',   texto: 'Encaja las figuras y forma 1 entero.' }
  }
};
