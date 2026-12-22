/* Qué dice el botón según lo que está cerca.
   Los murales y las puertas tienen su propia palabra en islas/.../puertas.js */
JUEGO.exploracion.PALABRAS = {
  personaje: 'Hablar',
  letrero: 'Leer',
  cofre: 'Abrir',
  fogata: 'Descansar',
  R: 'Romper',
  barco: 'Navegar',
  taller: 'Practicar',
  resorte: 'Saltar',
};

JUEGO.exploracion.palabra = function (cosa) {
  if (cosa?.tipo === 'mural') return JUEGO.exploracion.puertaDe(cosa).accion;
  return JUEGO.exploracion.PALABRAS[cosa?.tipo] || 'Usar';
};
