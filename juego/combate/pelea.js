/* Estado del combate actual. Lo prepara preparar.js y lo usan todos los demás. */
Object.assign(JUEGO.pelea, {
  origen: null, // de dónde viene: { id, enemigo, recompensa }
  ficha: null, // la ficha del enemigo (islas/.../enemigos.js) con la dificultad aplicada
  dificultad: null,
  estado: '', // inicio, pelea, cambio (de ronda), victoria, derrota o fin
  reloj: 0, // segundos que faltan para pasar al siguiente estado
  ronda: 0,
  partes: 4, // en cuántas partes está dividido el enemigo en esta ronda
  operacion: null, // la cuenta que se muestra después de cada golpe

  heroe: null,
  enemigo: null, // enemigo.vida es lo que falta quitarle (o llenarle)
  plataformas: [],
  rayos: [], // disparos del héroe
  ataques: [], // disparos del enemigo
  particulas: [],

  sacudida: 0,
  camara: null, // solo se usa en vertical
});
