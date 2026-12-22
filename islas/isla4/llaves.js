/* LLAVES: las piezas suman 1; las intrusas no sirven. */
Object.assign(JUEGO.datos.llaves, {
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
});
