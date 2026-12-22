/* ENTIDADES: qué significa cada letra del mapa que no es terreno. */
JUEGO.datos.islas.isla3.entidades = {
  I: { tipo: 'inicio', piso: ',' },
  V: { tipo: 'barco', piso: '~' },
  F: { tipo: 'fogata', piso: ',' },
  S: { tipo: 'letrero', piso: '.', dialogo: 'letrero3' },
  W: { tipo: 'taller', piso: '.', juegos: ['clasificar', 'lunas', 'vaso', 'completa', 'leer', 'sumas'] },
  M: { tipo: 'recoger', piso: 'auto', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },

  N: { tipo: 'personaje', piso: ',', aspecto: 'nieves', dialogo: 'nieves' },
  K: { tipo: 'personaje', piso: '.', aspecto: 'tempano', dialogo: 'tempano' },
  L: { tipo: 'personaje', piso: '.', aspecto: 'copito', dialogo: 'copito' },

  1: { tipo: 'enemigo', piso: '.', enemigo: 'muneco', recompensa: { pieza: 'hielo1' } },
  2: { tipo: 'enemigo', piso: '.', enemigo: 'copo', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },
  3: { tipo: 'enemigo', piso: '.', enemigo: 'copoMayor', recompensa: { pieza: 'acero1' } },
  4: { tipo: 'enemigo', piso: '.', enemigo: 'munecoMayor', recompensa: { pieza: 'acero2' } },
  5: { tipo: 'enemigo', piso: 'p', enemigo: 'sombra', recompensa: { pieza: 'lunar1' } },
  7: { tipo: 'enemigo', piso: 'p', enemigo: 'eclipse', recompensa: { pieza: 'lunar3' } },

  a: { tipo: 'altar', piso: '.', retos: ['clasifica1', 'lunas1', 'clasifica2'], recompensa: { pieza: 'hielo2' } },
  b: { tipo: 'altar', piso: '.', retos: ['vaso2', 'clasifica3', 'falta1'], recompensa: { pieza: 'acero3' } },
  c: { tipo: 'altar', piso: 'p', retos: ['clasifica4', 'vaso4', 'falta2'], recompensa: { pieza: 'lunar2' } },
  /* Altar opcional, en medio del lago: una chispa más para siempre */
  e: { tipo: 'altar', piso: '.', retos: ['lunas4', 'vaso5', 'falta3'], recompensa: { chispa: 1 } },

  m: { tipo: 'mural', aspecto: 'luna', piso: '-', requiere: 'cristalPartes', retos: ['vaso1', 'lunas2'] },
  n: { tipo: 'mural', aspecto: 'luna', piso: 'p', requiere: 'farol', retos: ['lunas3', 'vaso3'] },

  X: { tipo: 'cofre', piso: '.', llave: 'hielo', recompensa: { objeto: 'cristalPartes', cantidad: 1 } },
  Y: { tipo: 'cofre', piso: '.', llave: 'acero', recompensa: { objeto: 'farol', cantidad: 1 } },
  Z: { tipo: 'cofre', piso: 'p', llave: 'lunar', recompensa: { fragmento: 3 }, final: true }
};
