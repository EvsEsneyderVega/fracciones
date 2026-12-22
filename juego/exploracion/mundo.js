/* Estado de la isla que se está recorriendo. Lo prepara mapa/cargar.js y lo leen todos los demás. */
Object.assign(JUEGO.mundo, {
  isla: null, // los datos de la isla (carpeta islas/)
  ancho: 0, // tamaño del mapa, en casillas
  alto: 0,
  suelo: [], // la letra de terreno de cada casilla
  solido: [], // true donde no se puede caminar
  cosas: [], // personajes, cofres, enemigos, árboles...
  heroe: null, // { x, y, dir, andar, vx, vy, salto }
  camara: null, // { x, y }
  cerca: null, // la cosa que se puede usar ahora

  dormidos: {}, // enemigos que no atacan por unos segundos
  deIsla: null, // a qué isla pertenecen los dormidos
  derrotas: 0, // derrotas seguidas contra el mismo rival
  ultimoRival: null,
});
