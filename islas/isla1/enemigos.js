/* ENEMIGOS: sus fichas. Los dibujos están en la carpeta dibujos. */
Object.assign(JUEGO.datos.enemigos, {
  gota: {
    nombre: 'Gota gruñona', dibujo: 'gota', color: '#5cc46a', tamano: 1,
    vida: ['2/4', '3/4'], conducta: 'salta', velocidad: 0.95, dispara: 4, tiro: 'arco', dano: 0.5,
    fondo: 'bosque', plataformas: []
  },
  murcielago: {
    nombre: 'Murciélago', dibujo: 'murcielago', color: '#8b5fbf', tamano: 1,
    vida: ['3/4', '2/4'], conducta: 'vuela', velocidad: 1, dispara: 4.5, tiro: 'recto', dano: 0.5,
    fondo: 'bosque', plataformas: [[250, 62, 140]]
  },
  erizo: {
    nombre: 'Erizo de piedra', dibujo: 'erizo', color: '#c9803f', tamano: 1,
    vida: ['3/4', '4/4'], conducta: 'embiste', velocidad: 1.05, dispara: 3.6, tiro: 'arco', dano: 0.5,
    fondo: 'ruinas', plataformas: [[240, 62, 160]]
  },
  murcielagoMayor: {
    nombre: 'Gran murciélago', dibujo: 'murcielago', color: '#c2476f', tamano: 1.35,
    vida: ['4/4', '3/4'], conducta: 'vuela', velocidad: 1.15, dispara: 3.2, tiro: 'recto', dano: 0.5,
    fondo: 'ruinas', plataformas: [[120, 62, 110], [410, 62, 110]]
  },
  gotaTemplo: {
    nombre: 'Gota del templo', dibujo: 'gota', color: '#4a9fd8', tamano: 1.35,
    vida: ['3/4', '4/4'], conducta: 'salta', velocidad: 1.2, dispara: 2.8, tiro: 'arco', dano: 0.5,
    fondo: 'templo', plataformas: []
  },
  golem: {
    nombre: 'Gólem guardián', dibujo: 'golem', color: '#8b84a0', tamano: 1, jefe: true,
    vida: ['4/4', '3/4', '4/4', '2/4'], conducta: 'golem', velocidad: 1.15, dispara: 0, dano: 1,
    fondo: 'templo', plataformas: [[90, 62, 110], [440, 62, 110]]
  }
});
