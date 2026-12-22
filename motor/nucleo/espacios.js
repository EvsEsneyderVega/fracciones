/* El objeto JUEGO, donde vive todo. Aquí se crean sus cajones vacíos;
   cada archivo agrega una pieza en el cajón que le toca. */
const JUEGO = {
  /* Tamaño del dibujo. Cambia según la pantalla (ver motor/pantalla/ajustar.js) */
  ANCHO: 640,
  ALTO: 360,
  vertical: false,

  tiempo: 0, // segundos desde que se abrió el juego
  detenido: false, // true detiene el ciclo: sirve para hacer pruebas
  partida: null, // la partida actual (ver motor/guardado/nueva.js)
  escenas: {}, // titulo, intro, isla, combate, final y mapa

  /* Información del juego: la llenan las carpetas datos/ e islas/ */
  datos: {
    islas: {},
    retos: {},
    dialogos: {},
    textos: {},
    objetos: {},
    llaves: {},
    enemigos: {},
    musica: {},
    puertas: {}, // murales y puertas que se abren con un reto
  },

  /* Motor: no sabe nada de fracciones ni de islas */
  pantalla: {},
  entrada: {},
  audio: {},
  guardado: {},
  ui: {},

  /* Dibujo: solo pinta, nunca cambia el juego */
  dibujo: {
    cosas: {},
    iconos: {},
    terrenos: {},
    aspectos: {},
    enemigos: {},
    fondos: {},
    paisaje: {},
    cuadros: {},
    viaje: {},
    exploracion: { pintores: {} },
    combate: {},
  },

  /* Lógica del juego */
  exploracion: { acciones: {} }, // funciones de la isla
  mundo: {}, // estado de la isla que se está recorriendo
  combate: { conductas: {}, CAJAS: {} }, // funciones del combate
  pelea: {}, // estado del combate actual
  retos: { tipos: {} },
  generador: { tipos: {} },
  azar: {},
  inventario: {},
  cerradura: {},
  taller: {},
  titulo: {},
  intro: {},
  viaje: {},
  final: {},
  menu: {},
};
