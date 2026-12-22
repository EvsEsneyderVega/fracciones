/* ENEMIGOS: sus fichas. Los dibujos están en la carpeta dibujos. */
Object.assign(JUEGO.datos.enemigos, {
  hongo: {
    nombre: 'Hongo cascarrabias', dibujo: 'hongo', color: '#e0566f', tamano: 1, meta: 'comparar',
    vida: ['3/3', '3/3'], regla: ['mayor', 'menor'], pares: 'abajo', conducta: 'salta', velocidad: 0.9, dispara: 4, tiro: 'arco', dano: 0.5,
    fondo: 'hongos', plataformas: []
  },
  polilla: {
    nombre: 'Polilla', dibujo: 'polilla', color: '#e8b04a', tamano: 1, meta: 'comparar',
    vida: ['2/2', '3/3'], regla: ['menor', 'mayor'], pares: 'abajo', conducta: 'vuela', velocidad: 1, dispara: 4.5, tiro: 'recto', dano: 0.5,
    fondo: 'hongos', plataformas: [[250, 62, 140]]
  },
  hongoMayor: {
    nombre: 'Gran hongo', dibujo: 'hongo', color: '#7a6fd0', tamano: 1.35, meta: 'comparar',
    vida: ['3/3', '3/3'], regla: ['mayor', 'menor'], pares: 'arriba', conducta: 'salta', velocidad: 1.05, dispara: 3.4, tiro: 'arco', dano: 0.5,
    fondo: 'hongos', plataformas: []
  },
  pesa: {
    nombre: 'Pesa gruñona', dibujo: 'pesa', color: '#7d88a8', tamano: 1.1, meta: 'comparar',
    vida: ['3/3', '4/4'], regla: ['menor', 'mayor'], pares: 'arriba', conducta: 'embiste', velocidad: 1.05, dispara: 0, dano: 0.5,
    fondo: 'hongos', plataformas: [[240, 62, 160]]
  },
  polillaMayor: {
    nombre: 'Gran polilla', dibujo: 'polilla', color: '#c26be8', tamano: 1.35, meta: 'comparar',
    vida: ['3/3', '4/4'], regla: ['mayor', 'menor'], pares: 'mixto', conducta: 'vuela', velocidad: 1.1, dispara: 3.6, tiro: 'recto', dano: 0.5,
    fondo: 'torre', plataformas: [[120, 62, 110], [410, 62, 110]]
  },
  desnivel: {
    nombre: 'Don Desnivel', dibujo: 'desnivel', color: '#dc9f1d', tamano: 1, jefe: true, meta: 'comparar',
    vida: ['3/3', '3/3', '4/4'], regla: ['mayor', 'menor', 'mayor'], pares: 'mixto', conducta: 'balanza', velocidad: 1, dispara: 0, dano: 0.5,
    fondo: 'torre', plataformas: [[90, 62, 110], [440, 62, 110]]
  }
});
