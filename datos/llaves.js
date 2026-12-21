/* ============================================================
   LLAVES ROTAS
   Las "piezas" deben sumar exactamente 1.
   Las "intrusas" son piezas viejas que están junto al cofre y
   NO sirven: están para que haya que pensar.
   Evita que una intrusa permita sumar 1 de otra manera.
   ============================================================ */
JUEGO.datos.llaves = {
  madera: {
    nombre: 'Llave de madera', color: '#b9773f', brillo: '#e0a868',
    piezas: { madera1: '1/2', madera2: '1/2' },
    intrusas: ['1/4']
  },
  bronce: {
    nombre: 'Llave de bronce', color: '#c06a3e', brillo: '#f0a070',
    piezas: { bronce1: '1/3', bronce2: '1/3', bronce3: '1/3' },
    intrusas: ['1/2']
  },
  oro: {
    nombre: 'Llave de oro', color: '#dc9f1d', brillo: '#ffe07a',
    piezas: { oro1: '1/4', oro2: '2/4', oro3: '1/4' },
    intrusas: ['1/3']
  }
};
