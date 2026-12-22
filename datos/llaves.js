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
  },

  /* Isla 2 */
  cobre: {
    nombre: 'Llave de cobre', color: '#2f9c8a', brillo: '#8fdccb',
    piezas: { cobre1: '2/5', cobre2: '3/5' },
    intrusas: ['4/5']
  },
  plata: {
    nombre: 'Llave de plata', color: '#8a93b5', brillo: '#dde3f5',
    piezas: { plata1: '1/6', plata2: '2/6', plata3: '3/6' },
    intrusas: ['1/4']
  },
  cristal: {
    nombre: 'Llave de cristal', color: '#c26be8', brillo: '#efc4ff',
    piezas: { cristal1: '3/8', cristal2: '1/8', cristal3: '4/8' },
    intrusas: ['6/8']
  },

  /* Isla 3 */
  hielo: {
    nombre: 'Llave de hielo', color: '#4aa9d6', brillo: '#c8f0ff',
    piezas: { hielo1: '1/5', hielo2: '4/5' },
    intrusas: ['3/5']
  },
  acero: {
    nombre: 'Llave de acero', color: '#6c7f99', brillo: '#c6d3e4',
    piezas: { acero1: '2/7', acero2: '2/7', acero3: '3/7' },
    intrusas: ['1/7']
  },
  lunar: {
    nombre: 'Llave lunar', color: '#7a6fd0', brillo: '#fff0b8',
    piezas: { lunar1: '2/9', lunar2: '3/9', lunar3: '4/9' },
    intrusas: ['8/9']
  },

  /* Isla 4 */
  ambar: {
    nombre: 'Llave de ámbar', color: '#e08a2e', brillo: '#ffd590',
    piezas: { ambar1: '3/7', ambar2: '4/7' },
    intrusas: ['5/7']
  },
  coral: {
    nombre: 'Llave de coral', color: '#e0566f', brillo: '#ffb5bf',
    piezas: { coral1: '2/10', coral2: '3/10', coral3: '5/10' },
    intrusas: ['4/10']
  },
  real: {
    nombre: 'Llave real', color: '#8a55b8', brillo: '#ffd75e',
    piezas: { real1: '2/12', real2: '3/12', real3: '7/12' },
    intrusas: ['6/12']
  }
};
