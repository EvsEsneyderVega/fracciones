/* LLAVES: las piezas suman 1; las intrusas no sirven. */
Object.assign(JUEGO.datos.llaves, {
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
  }
});
