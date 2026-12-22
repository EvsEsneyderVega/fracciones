/* ENEMIGOS: sus fichas. Los dibujos están en la carpeta dibujos. */
Object.assign(JUEGO.datos.enemigos, {
  mancha: {
    nombre: 'Mancha', dibujo: 'mancha', color: '#4c8ff0', tamano: 1,
    vida: ['3/4', '2/4'], vidaComo: 'circulo', conducta: 'salta', velocidad: 1.1, dispara: 3.4, tiro: 'arco', dano: 0.5,
    fondo: 'jardin', plataformas: []
  },
  marco: {
    nombre: 'Marco embrujado', dibujo: 'marco', color: '#b9773f', tamano: 1,
    vida: ['2/4', '3/4'], vidaComo: 'cuadro', conducta: 'aparece', velocidad: 1, dispara: 1.5, tiro: 'recto', dano: 0.5,
    fondo: 'jardin', plataformas: [[250, 62, 140]]
  },
  pincelLoco: {
    nombre: 'Pincel loco', dibujo: 'pincel', color: '#ff5d73', tamano: 1,
    vida: ['4/4', '3/4'], vidaComo: 'barra', conducta: 'embiste', velocidad: 1.15, dispara: 3.2, tiro: 'arco', dano: 0.5,
    fondo: 'jardin', plataformas: [[240, 62, 160]]
  },
  marcoDorado: {
    nombre: 'Marco dorado', dibujo: 'marco', color: '#dc9f1d', tamano: 1.2,
    vida: ['3/4', '4/4'], vidaComo: 'circulo', conducta: 'aparece', velocidad: 1.15, dispara: 1.3, tiro: 'recto', dano: 0.5,
    fondo: 'jardin', plataformas: [[110, 62, 120], [410, 62, 120]]
  },
  manchaTinta: {
    nombre: 'Mancha de tinta', dibujo: 'mancha', color: '#6a4fb0', tamano: 1.35,
    vida: ['4/4', '1/4', '3/4'], vidaComo: 'cuadro', conducta: 'salta', velocidad: 1.25, dispara: 2.6, tiro: 'arco', dano: 0.5,
    fondo: 'galeria', plataformas: []
  },
  borron: {
    nombre: 'Gran Borrón', dibujo: 'borron', color: '#3d2f63', tamano: 1, jefe: true,
    vida: ['4/4', '2/4', '3/4', '4/4'], vidaComo: 'circulo', conducta: 'borron', velocidad: 1, dispara: 0, dano: 1,
    fondo: 'galeria', plataformas: [[90, 62, 110], [440, 62, 110]]
  }
});
