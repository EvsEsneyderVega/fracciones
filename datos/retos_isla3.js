/* ============================================================
   RETOS DE LA ISLA 3: cuándo una fracción es igual a 1

   TIPOS NUEVOS (js/escenas/enteros.js)
   clasificar  tarjetas: ['4/4', '3/4']   separar las que son 1 de las que no llegan
   lunas       lunas: ['3/4', '2/6']      unir cada luna con el pedazo que le falta para 1
                                         (no repitas valores: a 2/6 y a 1/3 les falta lo mismo)
   vaso        inicio: '1/6', jarras: ['1/6', '2/6'], usos: 3
               llenar justo hasta 1. "usos" es cuántas jarras hay que echar (se puede omitir)
   ============================================================ */
Object.assign(JUEGO.datos.retos, {
  clasifica1: { tipo: 'clasificar', tarjetas: ['2/2', '1/2', '4/4', '3/4'], pregunta: '¿Cuáles son 1 entero y cuáles no llegan?' },
  clasifica2: { tipo: 'clasificar', tarjetas: ['5/6', '3/3', '6/6', '2/3', '1/6'], pregunta: '¿Cuáles son 1 entero y cuáles no llegan?' },
  clasifica3: { tipo: 'clasificar', tarjetas: ['7/8', '8/8', '4/5', '5/5', '3/8'], pregunta: '¿Cuáles son 1 entero y cuáles no llegan?' },
  clasifica4: { tipo: 'clasificar', tarjetas: ['9/10', '10/10', '7/7', '6/7', '9/9', '8/9'], pregunta: 'Mira bien: ¿cuáles son 1 entero?' },

  lunas1: { tipo: 'lunas', lunas: ['1/2', '3/4', '1/3'], pregunta: 'Une cada luna con el pedazo que le falta para ser 1.' },
  lunas2: { tipo: 'lunas', lunas: ['2/5', '5/6', '1/4'], pregunta: 'Une cada luna con el pedazo que le falta para ser 1.' },
  lunas3: { tipo: 'lunas', lunas: ['3/8', '5/6', '1/5', '2/3'], pregunta: 'Une cada luna con el pedazo que le falta para ser 1.' },
  lunas4: { tipo: 'lunas', lunas: ['7/8', '3/8', '2/8', '4/8'], pregunta: 'Une cada luna con el pedazo que le falta para ser 1.' },

  vaso1: { tipo: 'vaso', inicio: '1/4', jarras: ['1/4', '2/4'], pregunta: 'Llena el vaso justo hasta 1.' },
  vaso2: { tipo: 'vaso', inicio: '1/6', jarras: ['1/6', '2/6'], usos: 3, pregunta: 'Llena el vaso hasta 1 con exactamente 3 jarras.' },
  vaso3: { tipo: 'vaso', inicio: '2/8', jarras: ['1/8', '3/8'], usos: 2, pregunta: 'Llena el vaso hasta 1 con exactamente 2 jarras.' },
  vaso4: { tipo: 'vaso', inicio: '1/10', jarras: ['2/10', '3/10'], usos: 4, pregunta: 'Llena el vaso hasta 1 con exactamente 4 jarras.' },
  vaso5: { tipo: 'vaso', inicio: '0/9', jarras: ['1/9', '4/9'], usos: 3, pregunta: 'El vaso está vacío. Llénalo hasta 1 con exactamente 3 jarras.' },

  falta1: { tipo: 'completar', operacion: ['3/5', '+', '?', '=', '5/5'], fichas: ['1/5', '2/5', '3/5', '5/5'], pregunta: '¿Cuánto le falta a {3/5} para ser 1?' },
  falta2: { tipo: 'completar', operacion: ['?', '−', '2/7', '=', '5/7'], fichas: ['3/7', '5/7', '6/7', '7/7'], pregunta: 'A 1 entero le quitaron {2/7}. ¿Cómo se escribe ese entero?' },
  falta3: { tipo: 'completar', operacion: ['?', '+', '?', '=', '8/8'], fichas: ['3/8', '4/8', '5/8', '6/8'], pregunta: '¿Qué dos fracciones forman 1?' }
});
