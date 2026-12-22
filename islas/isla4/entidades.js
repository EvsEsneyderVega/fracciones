/* ENTIDADES: qué significa cada letra del mapa que no es terreno. */
JUEGO.datos.islas.isla4.entidades = {
  I: { tipo: 'inicio', piso: ',' },
  V: { tipo: 'barco', piso: '~' },
  F: { tipo: 'fogata', piso: ',' },
  S: { tipo: 'letrero', piso: '.', dialogo: 'letrero4' },
  W: { tipo: 'taller', piso: '.', juegos: ['comparar', 'ordenar', 'recta', 'clasificar', 'parejas', 'restas'] },
  M: { tipo: 'recoger', piso: 'auto', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },

  N: { tipo: 'personaje', piso: ',', aspecto: 'romana', dialogo: 'romana' },
  K: { tipo: 'personaje', piso: '.', aspecto: 'quilate', dialogo: 'quilate' },
  L: { tipo: 'personaje', piso: '.', aspecto: 'gramo', dialogo: 'gramo' },

  1: { tipo: 'enemigo', piso: '.', enemigo: 'hongo', recompensa: { pieza: 'ambar1' } },
  2: { tipo: 'enemigo', piso: '.', enemigo: 'polilla', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },
  3: { tipo: 'enemigo', piso: '.', enemigo: 'hongoMayor', recompensa: { pieza: 'coral1' } },
  4: { tipo: 'enemigo', piso: '.', enemigo: 'pesa', recompensa: { pieza: 'coral2' } },
  5: { tipo: 'enemigo', piso: 'p', enemigo: 'polillaMayor', recompensa: { pieza: 'real1' } },
  7: { tipo: 'enemigo', piso: 'p', enemigo: 'desnivel', recompensa: { pieza: 'real3' } },

  a: { tipo: 'altar', piso: '.', retos: ['compara1', 'compara2', 'ordena1'], recompensa: { pieza: 'ambar2' } },
  b: { tipo: 'altar', piso: '.', retos: ['recta1', 'compara3', 'ordena2'], recompensa: { pieza: 'coral3' } },
  c: { tipo: 'altar', piso: 'p', retos: ['ordena5', 'compara7', 'recta4'], recompensa: { pieza: 'real2' } },
  /* Altar opcional, en el islote del sur: un corazón más */
  e: { tipo: 'altar', piso: '.', retos: ['ordena4', 'recta3', 'compara6'], recompensa: { corazon: 1 } },

  /* Hongos saltarines, por parejas */
  q: { tipo: 'resorte', piso: '-', hacia: 'r', requiere: 'botas' },
  r: { tipo: 'resorte', piso: '-', hacia: 'q', requiere: 'botas' },
  s: { tipo: 'resorte', piso: '.', hacia: 't', requiere: 'botas' },
  t: { tipo: 'resorte', piso: '.', hacia: 's', requiere: 'botas' },
  v: { tipo: 'resorte', piso: '.', hacia: 'w', requiere: 'botas' },
  w: { tipo: 'resorte', piso: '.', hacia: 'v', requiere: 'botas' },

  n: { tipo: 'mural', aspecto: 'balanza', piso: 'p', requiere: 'pesa', retos: ['compara4', 'ordena3'] },
  m: { tipo: 'mural', aspecto: 'balanza', piso: 'p', requiere: 'pesa', retos: ['recta2', 'compara5'] },

  X: { tipo: 'cofre', piso: '.', llave: 'ambar', recompensa: { objeto: 'botas', cantidad: 1 } },
  Y: { tipo: 'cofre', piso: '.', llave: 'coral', recompensa: { objeto: 'pesa', cantidad: 1 } },
  Z: { tipo: 'cofre', piso: 'p', llave: 'real', recompensa: { fragmento: 4 }, final: true }
};
