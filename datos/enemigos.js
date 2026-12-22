/* ============================================================
   ENEMIGOS
   vida         -> una fracción por ronda: ['2/4', '3/4'] son dos rondas.
                   El denominador debe servir con tus ataques (cuartos).
   meta         -> 'llenar': en vez de vaciarlo hay que completarlo hasta 1.
                   En ese caso "vida" es con cuánto empieza lleno.
                   'comparar': cada rayo trae una fracción y hay que disparar la que pide.
                   "vida" son los aciertos que faltan. regla: 'mayor' o 'menor' por ronda.
                   pares: 'abajo' (mismo número de abajo), 'arriba' (mismo de arriba) o 'mixto'
   conducta     -> salta, vuela, embiste, aparece, lanza, golem, borron, eclipse o balanza (js/escenas/combate.js)
   vidaComo     -> 'circulo', 'cuadro' o 'barra': muestra la vida como una figura, sin números
   velocidad    -> 1 es normal; menos es más fácil
   dispara      -> cada cuántos segundos lanza un proyectil (0 = nunca)
   tiro         -> 'arco' (cae como una pelota) o 'recto' (va hacia ti)
   dano         -> cuánto corazón quita: 0.5 es medio corazón
   plataformas  -> [x, altura sobre el suelo, ancho]
   El escenario mide 640 de ancho.
   ============================================================ */
JUEGO.datos.enemigos = {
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
  },

  /* ---------- Isla 2 ---------- */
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
  },

  /* ---------- Isla 3 ---------- */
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
  },

  /* ---------- Isla 4 ---------- */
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
};

/* ============================================================
   DIFICULTAD: se elige en el menú de pausa.
   velocidad -> multiplica la velocidad de todos los enemigos
   escudo    -> segundos que el enemigo queda protegido después de un golpe
   disparos  -> multiplica la espera entre proyectiles (0 = no disparan)
   rondas    -> máximo de rondas (los jefes siempre usan todas)
   ============================================================ */
JUEGO.datos.dificultad = {
  facil:   { nombre: 'Fácil',   velocidad: 0.85, escudo: 0,   disparos: 0,   rondas: 1 },
  normal:  { nombre: 'Normal',  velocidad: 1,    escudo: 0.8, disparos: 1,   rondas: 9 },
  dificil: { nombre: 'Difícil', velocidad: 1.25, escudo: 1.1, disparos: 0.7, rondas: 9 }
};
