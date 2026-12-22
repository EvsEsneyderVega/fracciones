/* ============================================================
   RETOS DE LA ISLA 4: comparar fracciones

   TIPOS NUEVOS (js/escenas/comparar.js)
   comparar  a: '3/5', b: '2/5', figuras: true     elegir <, = o >. La balanza se inclina.
   ordenar   fracciones: ['3/6', '1/6', '5/6']     de menor a mayor. figuras: true muestra barras
   recta     partes: 8, fracciones: ['3/8', '6/8'] ubicar cada una entre 0 y 1

   En tercero conviene comparar fracciones con el mismo número de abajo
   (3/5 y 2/5) o con el mismo número de arriba (1/3 y 1/4).
   ============================================================ */
Object.assign(JUEGO.datos.retos, {
  compara1: { tipo: 'comparar', a: '3/5', b: '2/5', figuras: true, pregunta: '¿Cuál pesa más? Elige el signo.' },
  compara2: { tipo: 'comparar', a: '1/4', b: '1/3', figuras: true, pregunta: '¿Cuál pesa más? Elige el signo.' },
  compara3: { tipo: 'comparar', a: '2/3', b: '2/8', figuras: true, pregunta: '¿Cuál pesa más? Elige el signo.' },
  compara4: { tipo: 'comparar', a: '4/9', b: '7/9', pregunta: 'Equilibra la puerta: elige el signo.' },
  compara5: { tipo: 'comparar', a: '1/2', b: '1/10', pregunta: 'Equilibra la puerta: elige el signo.' },
  compara6: { tipo: 'comparar', a: '3/10', b: '3/4', pregunta: '¿Cuál pesa más? Elige el signo.' },
  compara7: { tipo: 'comparar', a: '4/4', b: '6/6', pregunta: 'Piénsalo bien: ¿cuál pesa más?' },

  ordena1: { tipo: 'ordenar', fracciones: ['3/6', '1/6', '5/6'], figuras: true, pregunta: 'Ordena de menor a mayor.' },
  ordena2: { tipo: 'ordenar', fracciones: ['1/2', '1/6', '1/3'], figuras: true, pregunta: 'Ordena de menor a mayor.' },
  ordena3: { tipo: 'ordenar', fracciones: ['5/8', '2/8', '7/8', '3/8'], pregunta: 'Ordena de menor a mayor.' },
  ordena4: { tipo: 'ordenar', fracciones: ['1/5', '1/2', '1/9', '1/4'], pregunta: 'Ordena de menor a mayor.' },
  ordena5: { tipo: 'ordenar', fracciones: ['3/4', '3/10', '3/5', '3/3'], pregunta: 'Ordena de menor a mayor.' },

  recta1: { tipo: 'recta', partes: 4, fracciones: ['3/4', '1/4'], pregunta: 'Ubica cada fracción en la recta.' },
  recta2: { tipo: 'recta', partes: 6, fracciones: ['2/6', '5/6'], pregunta: 'Ubica cada fracción en la recta.' },
  recta3: { tipo: 'recta', partes: 10, fracciones: ['7/10', '3/10', '9/10'], pregunta: 'Ubica cada fracción en la recta.' },
  recta4: { tipo: 'recta', partes: 8, fracciones: ['5/8', '2/8', '8/8'], pregunta: 'Ubica cada fracción en la recta.' }
});
