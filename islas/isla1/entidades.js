/* ENTIDADES: qué significa cada letra del mapa que no es terreno. */
JUEGO.datos.islas.isla1.entidades = {
  I: { tipo: 'inicio', piso: ',' },
  V: { tipo: 'barco', piso: '~' },
  F: { tipo: 'fogata', piso: ',' },
  W: { tipo: 'taller', piso: '.' },
  S: { tipo: 'letrero', piso: '.', dialogo: 'letrero' },
  M: { tipo: 'recoger', piso: 'auto', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },

  N: { tipo: 'personaje', piso: ',', aspecto: 'numa', dialogo: 'numa' },
  K: { tipo: 'personaje', piso: '.', aspecto: 'tino', dialogo: 'tino' },
  L: { tipo: 'personaje', piso: '.', aspecto: 'lia', dialogo: 'lia' },

  /* enemigo: nombre de la ficha en enemigos.js */
  1: { tipo: 'enemigo', piso: '.', enemigo: 'gota', recompensa: { pieza: 'madera1' } },
  2: { tipo: 'enemigo', piso: '.', enemigo: 'murcielago', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },
  3: { tipo: 'enemigo', piso: '.', enemigo: 'erizo', recompensa: { pieza: 'bronce1' } },
  4: { tipo: 'enemigo', piso: '.', enemigo: 'murcielagoMayor', recompensa: { pieza: 'bronce2' } },
  5: { tipo: 'enemigo', piso: 'p', enemigo: 'gotaTemplo', recompensa: { pieza: 'oro1' } },
  7: { tipo: 'enemigo', piso: 'p', enemigo: 'golem', recompensa: { pieza: 'oro2' } },

  /* retos: lista de nombres de retos.js */
  a: { tipo: 'altar', piso: '.', retos: ['iguales1', 'iguales2', 'iguales3'], recompensa: { pieza: 'madera2' } },
  b: { tipo: 'altar', piso: '.', retos: ['cortar2', 'cortar4'], arregla: 'puente' },
  c: { tipo: 'altar', piso: 'p', retos: ['nombre1', 'nombre2', 'pintar1', 'mosaico1'], recompensa: { pieza: 'bronce3' } },
  d: { tipo: 'altar', piso: 'p', retos: ['cortar3', 'unidad1', 'armar1', 'quitar1'], recompensa: { pieza: 'oro3' } },

  /* llave: nombre de la llave en llaves.js */
  X: { tipo: 'cofre', piso: '.', llave: 'madera', recompensa: { objeto: 'rayoDoble', cantidad: 1 } },
  Y: { tipo: 'cofre', piso: 'p', llave: 'bronce', recompensa: { objeto: 'martillo', cantidad: 1 } },
  Z: { tipo: 'cofre', piso: 'p', llave: 'oro', recompensa: { fragmento: 1 }, final: true }
};
