/* ENEMIGOS: sus fichas. Los dibujos están en la carpeta dibujos. */
Object.assign(JUEGO.datos.enemigos, {
  muneco: {
    nombre: 'Muñeco incompleto', dibujo: 'muneco', color: '#f4f9ff', tamano: 1, meta: 'llenar',
    vida: ['2/4', '1/4'], conducta: 'lanza', velocidad: 1, dispara: 0, dano: 0.5,
    fondo: 'nieve', plataformas: []
  },
  copo: {
    nombre: 'Copo roto', dibujo: 'copo', color: '#8fdcf5', tamano: 1, meta: 'llenar',
    vida: ['1/4', '2/4'], vidaComo: 'circulo', conducta: 'vuela', velocidad: 1.05, dispara: 4.2, tiro: 'recto', dano: 0.5,
    fondo: 'nieve', plataformas: [[250, 62, 140]]
  },
  copoMayor: {
    nombre: 'Gran copo', dibujo: 'copo', color: '#a99cf0', tamano: 1.3, meta: 'llenar',
    vida: ['1/3', '1/6'], vidaComo: 'circulo', conducta: 'vuela', velocidad: 1.15, dispara: 3.4, tiro: 'recto', dano: 0.5,
    fondo: 'nieve', plataformas: [[120, 62, 110], [410, 62, 110]]
  },
  munecoMayor: {
    nombre: 'Muñeco gigante', dibujo: 'muneco', color: '#e3efff', tamano: 1.3, meta: 'llenar',
    vida: ['2/5', '1/6'], conducta: 'lanza', velocidad: 1.2, dispara: 0, dano: 0.5,
    fondo: 'nieve', plataformas: [[240, 62, 160]]
  },
  sombra: {
    nombre: 'Sombra hueca', dibujo: 'sombra', color: '#5d5794', tamano: 1.1, meta: 'llenar',
    vida: ['2/6', '1/5', '3/8'], vidaComo: 'barra', conducta: 'aparece', velocidad: 1, dispara: 1.8, tiro: 'recto', dano: 0.5,
    fondo: 'cueva', plataformas: [[250, 62, 140]]
  },
  eclipse: {
    nombre: 'Eclipse', dibujo: 'eclipse', color: '#ffe6a0', tamano: 1, jefe: true, meta: 'llenar',
    vida: ['1/3', '2/6', '1/5', '2/8'], vidaComo: 'circulo', conducta: 'eclipse', velocidad: 1, dispara: 0, dano: 0.5,
    fondo: 'cueva', plataformas: [[90, 62, 110], [440, 62, 110]]
  }
});
