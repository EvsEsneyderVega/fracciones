/* ============================================================
   RETOS DE LOS ALTARES (grado tercero)

   figura: { forma: 'circulo' | 'barra' | 'cuadro', partes: 4, pintadas: 1 }
     Para partes desiguales usa una lista de tamaños: partes: [1, 3, 1, 2]

   TIPOS DE RETO
   elegirFigura    opciones: figuras, correcta: posición (empieza en 0)
   elegirFraccion  figura + opciones: fracciones, correcta: '1/4'
   cortar          partes: en cuántas partes iguales hay que cortar
   pintar          forma, partes, y objetivo: '2/4'

   También hay rompecabezas: armar, quitar, completar y mosaico.
   Se explican en js/escenas/rompecabezas.js y no necesitan "ayuda":
   el juego explica el error con la operación que hizo el niño.

   "ayuda" se muestra cuando la respuesta no es correcta.
   ============================================================ */
Object.assign(JUEGO.datos.retos, {
  iguales1: {
    tipo: 'elegirFigura', pregunta: '¿Cuál está partida en partes iguales?',
    opciones: [ { forma: 'circulo', partes: [1, 3] }, { forma: 'circulo', partes: 2 }, { forma: 'circulo', partes: [2, 1, 1] } ],
    correcta: 1, ayuda: 'Fíjate si todas las partes tienen el mismo tamaño.'
  },
  iguales2: {
    tipo: 'elegirFigura', pregunta: '¿En cuál barra todas las partes son iguales?',
    opciones: [ { forma: 'barra', partes: 3 }, { forma: 'barra', partes: [1, 2, 1] }, { forma: 'barra', partes: [3, 1, 2] } ],
    correcta: 0, ayuda: 'Compara la parte más grande con la más pequeña. Deben medir lo mismo.'
  },
  iguales3: {
    tipo: 'elegirFigura', pregunta: '¿Cuál muestra {1/4} pintado?',
    opciones: [ { forma: 'cuadro', partes: [1, 3, 2, 2], pintadas: 1 }, { forma: 'cuadro', partes: 3, pintadas: 1 }, { forma: 'cuadro', partes: 4, pintadas: 1 } ],
    correcta: 2, ayuda: '{1/4} es 1 parte de 4 partes IGUALES.'
  },
  cortar2: { tipo: 'cortar', partes: 2, pregunta: 'Corta el tronco en 2 partes iguales. Mueve la sierra.', ayuda: 'Una parte quedó más grande que la otra.' },
  cortar3: { tipo: 'cortar', partes: 3, pregunta: 'Corta el bloque en 3 partes iguales.', ayuda: 'Compara las tres partes: todas deben medir lo mismo.' },
  cortar4: { tipo: 'cortar', partes: 4, pregunta: 'Ahora corta el tronco en 4 partes iguales.', ayuda: 'Primero busca la mitad. Después, la mitad de cada mitad.' },
  nombre1: {
    tipo: 'elegirFraccion', pregunta: '¿Qué fracción está pintada?',
    figura: { forma: 'circulo', partes: 3, pintadas: 1 }, opciones: ['1/2', '1/3', '3/1'], correcta: '1/3',
    ayuda: 'Abajo va el total de partes iguales. Arriba, las partes pintadas.'
  },
  nombre2: {
    tipo: 'elegirFraccion', pregunta: '¿Qué fracción está pintada?',
    figura: { forma: 'barra', partes: 4, pintadas: 3 }, opciones: ['3/4', '1/4', '4/3'], correcta: '3/4',
    ayuda: 'Cuenta todas las partes para el número de abajo y las pintadas para el de arriba.'
  },
  pintar1: { tipo: 'pintar', forma: 'circulo', partes: 6, objetivo: '2/6', pregunta: 'Pinta {2/6} del círculo.', ayuda: 'El número de arriba dice cuántas partes debes pintar.' },
  pintar2: { tipo: 'pintar', forma: 'barra', partes: 4, objetivo: '4/4', pregunta: 'Pinta {4/4} de la barra.', ayuda: 'Son 4 partes de un total de 4.' },
  unidad1: {
    tipo: 'elegirFraccion', pregunta: '¿Cuál de estas fracciones forma 1 entero?',
    figura: { forma: 'circulo', partes: 3, pintadas: 3 }, opciones: ['1/3', '2/3', '3/3'], correcta: '3/3',
    ayuda: 'Hay 1 entero cuando tienes TODAS las partes.'
  },

  /* ---------- Rompecabezas ---------- */
  mosaico1: { tipo: 'mosaico', ancho: 3, alto: 2, piezas: [['XX', 'X.'], ['.X', 'XX']], pregunta: 'Encaja las piezas hasta llenar la tabla.' },
  armar1: { tipo: 'armar', objetivo: '3/4', piezas: ['1/4', '2/4', '2/4'], pregunta: 'Junta piezas hasta llegar a {3/4}.' },
  quitar1: { tipo: 'quitar', piezas: ['1/4', '2/4', '1/4'], dejar: '2/4', pregunta: 'Tienes {4/4}. Quita piezas hasta que queden {2/4}.' },
  completar1: { tipo: 'completar', operacion: ['1/4', '+', '?', '=', '3/4'], fichas: ['1/4', '2/4', '3/4'], pregunta: '¿Qué fracción falta en la suma?' }
});
