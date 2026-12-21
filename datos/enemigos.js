/* ============================================================
   ENEMIGOS
   vida         -> fracción inicial. Con un jefe, una lista: una por ronda.
                   El denominador debe servir con tus ataques (cuartos).
   conducta     -> salta, vuela, embiste o golem (js/escenas/combate.js)
   velocidad    -> 1 es normal; menos es más fácil
   dano         -> cuánto corazón quita: 0.5 es medio corazón
   plataformas  -> [x, altura sobre el suelo, ancho]
   El escenario mide 640 de ancho.
   ============================================================ */
JUEGO.datos.enemigos = {
  gota: {
    nombre: 'Gota gruñona', dibujo: 'gota', color: '#5cc46a', tamano: 1,
    vida: ['2/4'], conducta: 'salta', velocidad: 0.8, dano: 0.5,
    fondo: 'bosque', plataformas: []
  },
  murcielago: {
    nombre: 'Murciélago', dibujo: 'murcielago', color: '#8b5fbf', tamano: 1,
    vida: ['3/4'], conducta: 'vuela', velocidad: 0.8, dano: 0.5,
    fondo: 'bosque', plataformas: [[250, 62, 140]]
  },
  erizo: {
    nombre: 'Erizo de piedra', dibujo: 'erizo', color: '#c9803f', tamano: 1,
    vida: ['3/4'], conducta: 'embiste', velocidad: 0.9, dano: 0.5,
    fondo: 'ruinas', plataformas: [[240, 62, 160]]
  },
  murcielagoMayor: {
    nombre: 'Gran murciélago', dibujo: 'murcielago', color: '#c2476f', tamano: 1.35,
    vida: ['4/4'], conducta: 'vuela', velocidad: 1.05, dano: 0.5,
    fondo: 'ruinas', plataformas: [[120, 62, 110], [410, 62, 110]]
  },
  gotaTemplo: {
    nombre: 'Gota del templo', dibujo: 'gota', color: '#4a9fd8', tamano: 1.35,
    vida: ['3/4'], conducta: 'salta', velocidad: 1.1, dano: 0.5,
    fondo: 'templo', plataformas: []
  },
  golem: {
    nombre: 'Gólem guardián', dibujo: 'golem', color: '#8b84a0', tamano: 1, jefe: true,
    vida: ['4/4', '3/4', '4/4'], conducta: 'golem', velocidad: 0.95, dano: 0.5,
    fondo: 'templo', plataformas: [[90, 62, 110], [440, 62, 110]]
  }
};
