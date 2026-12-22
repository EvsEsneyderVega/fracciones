/* ============================================================
   RETOS DE LA ISLA 2: leer y representar fracciones

   figura: además de lo que explica retos_tercero.js, acepta
     columnas: 3          cuadro en cuadrícula de 3 columnas
     pintadas: [0, 2, 5]  qué partes están pintadas (la primera es 0)

   TIPOS NUEVOS (js/escenas/lectura.js)
   escribir   figura: ...          el niño elige los dos números
              contar: 'blancas'    para preguntar por lo que NO está pintado
   parejas    figuras: [...]       unir cada figura con su fracción
   colorear   forma, partes, columnas y pedidos: [{ color, fraccion }]
              colores: rojo, azul, amarillo, verde
   ============================================================ */
Object.assign(JUEGO.datos.retos, {
  leer1: { tipo: 'escribir', pregunta: 'Escribe la fracción pintada.', figura: { forma: 'circulo', partes: 5, pintadas: 2 } },
  leer2: { tipo: 'escribir', pregunta: 'Escribe la fracción pintada.', figura: { forma: 'barra', partes: 6, pintadas: [0, 1, 3, 4, 5] } },
  leer3: { tipo: 'escribir', pregunta: 'Escribe la fracción pintada.', figura: { forma: 'cuadro', partes: 9, columnas: 3, pintadas: [0, 4, 5, 8] } },
  leer4: { tipo: 'escribir', pregunta: 'Escribe la fracción pintada.', figura: { forma: 'circulo', partes: 8, pintadas: [0, 2, 3, 5, 6] } },
  leer5: { tipo: 'escribir', pregunta: 'Escribe la fracción pintada.', figura: { forma: 'cuadro', partes: 12, columnas: 4, pintadas: [0, 1, 2, 5, 7, 8, 10] } },
  sinPintar1: { tipo: 'escribir', contar: 'blancas', pregunta: '¿Qué fracción quedó SIN pintar?', figura: { forma: 'barra', partes: 7, pintadas: 4 } },
  sinPintar2: { tipo: 'escribir', contar: 'blancas', pregunta: '¿Qué fracción quedó SIN pintar?', figura: { forma: 'circulo', partes: 6, pintadas: [1, 4] } },

  pareja1: { tipo: 'parejas', pregunta: 'Une cada figura con su fracción.', figuras: [
    { forma: 'circulo', partes: 2, pintadas: 1 }, { forma: 'barra', partes: 3, pintadas: 2 }, { forma: 'cuadro', partes: 4, pintadas: 1 } ] },
  pareja2: { tipo: 'parejas', pregunta: 'Une cada figura con su fracción.', figuras: [
    { forma: 'circulo', partes: 5, pintadas: 3 }, { forma: 'barra', partes: 5, pintadas: [1, 3] }, { forma: 'cuadro', partes: 6, columnas: 3, pintadas: [0, 2, 4] } ] },
  pareja3: { tipo: 'parejas', pregunta: 'Une cada figura con su fracción.', figuras: [
    { forma: 'circulo', partes: 8, pintadas: 3 }, { forma: 'barra', partes: 8, pintadas: 5 }, { forma: 'circulo', partes: 3, pintadas: 2 }, { forma: 'cuadro', partes: 9, columnas: 3, pintadas: [0, 3] } ] },
  pareja4: { tipo: 'parejas', pregunta: 'Une cada figura con su fracción.', figuras: [
    { forma: 'cuadro', partes: 6, columnas: 2, pintadas: [0, 1, 2, 5] }, { forma: 'circulo', partes: 6, pintadas: 5 }, { forma: 'barra', partes: 4, pintadas: [0, 1, 3] }, { forma: 'circulo', partes: 4, pintadas: 4 } ] },

  pinta1: { tipo: 'colorear', forma: 'barra', partes: 5, pedidos: [{ color: 'rojo', fraccion: '3/5' }], pregunta: 'Pinta {3/5} del mural de rojo.' },
  pinta2: { tipo: 'colorear', forma: 'cuadro', partes: 9, columnas: 3, pedidos: [{ color: 'azul', fraccion: '5/9' }], pregunta: 'Pinta {5/9} del mural de azul.' },
  colorea1: { tipo: 'colorear', forma: 'circulo', partes: 6, pedidos: [{ color: 'amarillo', fraccion: '3/6' }, { color: 'azul', fraccion: '2/6' }], pregunta: 'Pinta {3/6} de amarillo y {2/6} de azul.' },
  colorea2: { tipo: 'colorear', forma: 'cuadro', partes: 8, columnas: 4, pedidos: [{ color: 'rojo', fraccion: '3/8' }, { color: 'verde', fraccion: '4/8' }], pregunta: 'Pinta {3/8} de rojo y {4/8} de verde.' },
  colorea3: { tipo: 'colorear', forma: 'barra', partes: 10, pedidos: [{ color: 'verde', fraccion: '4/10' }, { color: 'rojo', fraccion: '1/10' }], pregunta: 'Pinta {4/10} de verde y {1/10} de rojo.' },
  colorea4: { tipo: 'colorear', forma: 'cuadro', partes: 12, columnas: 4, pedidos: [{ color: 'azul', fraccion: '5/12' }, { color: 'amarillo', fraccion: '3/12' }, { color: 'rojo', fraccion: '4/12' }], pregunta: 'Pinta {5/12} de azul, {3/12} de amarillo y {4/12} de rojo.' }
});
