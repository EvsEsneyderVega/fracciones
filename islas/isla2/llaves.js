/* LLAVES: las piezas suman 1; las intrusas no sirven. */
Object.assign(JUEGO.datos.llaves, {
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
  }
});
