/* ENTIDADES: qué significa cada letra del mapa que no es terreno. */
JUEGO.datos.islas.isla2.entidades = {
  I: { tipo: 'inicio', piso: ',' },
  V: { tipo: 'barco', piso: '~' },
  F: { tipo: 'fogata', piso: ',' },
  S: { tipo: 'letrero', piso: '.', dialogo: 'letrero2' },
  W: { tipo: 'taller', piso: '.', juegos: ['leer', 'parejas', 'colorear', 'sumas', 'restas', 'mosaico'] },
  M: { tipo: 'recoger', piso: 'auto', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },

  N: { tipo: 'personaje', piso: ',', aspecto: 'acuarela', dialogo: 'acuarela' },
  K: { tipo: 'personaje', piso: '.', aspecto: 'oleo', dialogo: 'oleo' },
  L: { tipo: 'personaje', piso: '.', aspecto: 'tiza', dialogo: 'tiza' },

  1: { tipo: 'enemigo', piso: '.', enemigo: 'mancha', recompensa: { pieza: 'cobre1' } },
  2: { tipo: 'enemigo', piso: '.', enemigo: 'marco', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },
  3: { tipo: 'enemigo', piso: '.', enemigo: 'pincelLoco', recompensa: { pieza: 'plata1' } },
  4: { tipo: 'enemigo', piso: '.', enemigo: 'marcoDorado', recompensa: { pieza: 'plata2' } },
  5: { tipo: 'enemigo', piso: 'p', enemigo: 'manchaTinta', recompensa: { pieza: 'cristal1' } },
  7: { tipo: 'enemigo', piso: 'p', enemigo: 'borron', recompensa: { pieza: 'cristal3' } },

  a: { tipo: 'altar', piso: '.', retos: ['leer1', 'leer2', 'pareja1'], recompensa: { pieza: 'cobre2' } },
  b: { tipo: 'altar', piso: '.', retos: ['leer3', 'sinPintar1', 'pareja2'], recompensa: { pieza: 'plata3' } },
  c: { tipo: 'altar', piso: 'p', retos: ['leer4', 'colorea3', 'pareja3'], recompensa: { pieza: 'cristal2' } },
  /* Altar opcional: da un corazón más para siempre */
  e: { tipo: 'altar', piso: '.', retos: ['sinPintar2', 'colorea4', 'leer5', 'pareja4'], recompensa: { corazon: 1 } },

  m: { tipo: 'mural', piso: '-', requiere: 'pincel', retos: ['pinta1', 'pinta2'] },
  n: { tipo: 'mural', piso: 'p', requiere: 'paleta', retos: ['colorea1', 'colorea2'] },

  X: { tipo: 'cofre', piso: '.', llave: 'cobre', recompensa: { objeto: 'pincel', cantidad: 1 } },
  Y: { tipo: 'cofre', piso: '.', llave: 'plata', recompensa: { objeto: 'paleta', cantidad: 1 } },
  Z: { tipo: 'cofre', piso: 'p', llave: 'cristal', recompensa: { fragmento: 2 }, final: true }
};
