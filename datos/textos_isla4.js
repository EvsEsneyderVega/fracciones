/* DIÁLOGOS DE LA ISLA 4. Funcionan igual que los de datos/textos.js */
Object.assign(JUEGO.datos.dialogos, {
  romana: {
    nombre: 'Doña Romana, la pesadora',
    charlas: [
      { despues: 'cofre:Z', texto: [ '¡Las balanzas volvieron a estar parejas! El mercado abre mañana.', 'Llévate ese fragmento y sigue tu viaje.' ] },
      { despues: 'cofre:Y', texto: [ '¡Mi pesa dorada! Con ella puedes equilibrar las puertas de la torre.', 'La torre está al norte del islote central. Arriba vive Don Desnivel.' ] },
      { despues: 'cofre:X', texto: [ '¡Las botas de salto! Ahora los hongos celestes te lanzarán de un islote a otro.', 'Hay uno al final del camino, al este del pueblo.' ] },
      { despues: 'hablar:romana', texto: [
        'Si el número de abajo es igual, gana la que tiene más partes: {4/6} es mayor que {2/6}.',
        'Si el de arriba es igual, mira el tamaño de las partes: {1/3} es mayor que {1/8}.' ] },
      { texto: [
        '¡Bienvenido al mercado! Soy doña Romana. Quebranto desniveló mis balanzas.',
        'Los bichos de esta isla solo respetan a quien sabe comparar.',
        'En cada combate, tus dos rayos tendrán fracciones distintas. Lee si te piden la MAYOR o la MENOR, y dispara esa.',
        'Empieza en el bosque de hongos, al norte del pueblo.' ] }
    ]
  },
  quilate: {
    nombre: 'Quilate, el joyero',
    charlas: [ { texto: [
      'Un truco de joyero: si partes algo en MÁS pedazos, cada pedazo es MÁS PEQUEÑO.',
      'Por eso {1/10} es menor que {1/2}, aunque 10 sea más que 2.' ] } ]
  },
  gramo: {
    nombre: 'Gramo',
    charlas: [ { texto: [
      '¿Viste el islote pequeño, al sur del central? Hay un altar que da un corazón.',
      'Se llega saltando en un hongo escondido.' ] } ]
  },
  letrero4: {
    nombre: 'Letrero',
    charlas: [ { texto: [ 'Norte: bosque de hongos. Este: hongo saltarín y torre. Sur: muelle.' ] } ]
  }
});

Object.assign(JUEGO.datos.textos, {
  tutorialComparar: [
    'Aquí cada rayo tiene una fracción distinta, y cambian después de cada golpe.',
    'Lee arriba qué te piden: la MAYOR o la MENOR. Compara y dispara ese rayo.',
    'Si te equivocas, el enemigo recupera fuerza. Tómate tu tiempo: ¡esquiva y piensa!' ]
});
