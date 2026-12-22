/* DIÁLOGOS: lo que dicen los personajes y letreros. */
Object.assign(JUEGO.datos.dialogos, {
  numa: {
    nombre: 'Numa, la guardiana',
    charlas: [
      { despues: 'cofre:Z', texto: [
        '¡Lo lograste! El primer fragmento vuelve a brillar.',
        'Quedan siete islas. Tu barco tiene el mapa. Mientras tanto, practica en el taller de Tino.' ] },
      { despues: 'cofre:Y', texto: [
        '¡Ese martillo rompe rocas! El templo está al norte de la aldea.',
        'Adentro vive un Gólem. Mira cuánta vida le queda antes de atacar.' ] },
      { despues: 'cofre:X', texto: [
        'El rayo doble quita {2/4} de un solo golpe.',
        'Pero ten cuidado: si quitas más de lo que queda, el enemigo se recupera un poco.' ] },
      { despues: 'hablar:numa', texto: [
        'Las llaves de esta isla se rompieron junto con la Joya.',
        'Junta sus piezas. Cuando formen 1 llave entera, el cofre se abrirá.' ] },
      { texto: [
        '¡Por fin llegaste! Soy Numa, guardiana de la Isla de las Partes Iguales.',
        'Un fragmento de la Joya Entera cayó aquí. Está en el gran cofre del templo.',
        'Las llaves de los cofres también se rompieron. Hay que juntar sus piezas hasta tener 1 entera.',
        'Recuerda el secreto de la isla: solo es una fracción justa si TODAS las partes son iguales.',
        'Empieza en el bosque, al oeste. ¡Suerte!' ] }
    ]
  },
  tino: {
    nombre: 'Tino, el carpintero',
    charlas: [
      { despues: 'altar:b', texto: [
        '¡Qué cortes tan parejos! Ahora el puente está firme.',
        'Al otro lado están las ruinas. Y si quieres practicar sumas y restas, usa mi taller.' ] },
      { texto: [
        'El puente se rompió y mis tablas quedaron chuecas.',
        'Usa el altar de aquí arriba: si cortas los troncos en partes iguales, el puente se arreglará.' ] }
    ]
  },
  lia: {
    nombre: 'Lía',
    charlas: [
      { texto: [
        '¡Hay medias manzanas tiradas por toda la isla!',
        'Si juntas {1/2} y {1/2}, tienes 1 manzana entera. Cómela desde tu mochila y recuperas 1 corazón.' ] }
    ]
  },
  letrero: {
    nombre: 'Letrero',
    charlas: [
      { texto: [ 'Oeste: bosque. Este: puente y ruinas. Norte: templo. Sur: playa. El taller de Tino está junto al camino.' ] }
    ]
  }
});
