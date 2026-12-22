/* DIÁLOGOS DE LA ISLA 3. Funcionan igual que los de datos/textos.js */
Object.assign(JUEGO.datos.dialogos, {
  nieves: {
    nombre: 'Nieves, la farera',
    charlas: [
      { despues: 'cofre:Z', texto: [ '¡La luna está entera otra vez! Mira cuánta luz.', 'Ya tienes otro pedazo de la Joya. Buen viaje.' ] },
      { despues: 'cofre:Y', texto: [ 'Con ese farol puedes entrar a la cueva del norte.', 'Ahí se esconde Eclipse, la luna rota. No está furiosa: está incompleta.' ] },
      { despues: 'cofre:X', texto: [
        '¡El cristal de partes! Ahora tus rayos se parten igual que el enemigo.',
        'Si está partido en 3, tus rayos valen {1/3} y {2/3}. Si está en 6, valen {1/6} y {2/6}.',
        'La puerta lunar del este ya puede abrirse.' ] },
      { despues: 'hablar:nieves', texto: [ 'Una fracción es igual a 1 cuando tiene TODAS sus partes.', 'Por eso {3/3}, {5/5} y {8/8} son lo mismo: 1 entero.' ] },
      { texto: [
        '¡Cuidado con el hielo! Soy Nieves. Quebranto pasó por aquí y a todo le arrancó un pedazo.',
        'Los muñecos y los copos están enojados porque les faltan partes.',
        'Aquí no hay que quitarles vida: hay que COMPLETARLOS hasta que sean 1.',
        'Empieza en el bosque de pinos, al noroeste.' ] }
    ]
  },
  tempano: {
    nombre: 'Témpano, el pescador',
    charlas: [ { texto: [
      'En medio del lago congelado hay un altar. El hielo resbala: suelta el paso antes de llegar.',
      'Dicen que da una chispa más para disparar.' ] } ]
  },
  copito: {
    nombre: 'Copito',
    charlas: [ { texto: [
      'Para saber cuánto falta para 1, cuento las partes vacías.',
      'Si hay {5/8}, faltan 3 partes de 8: {3/8}. ¡Juntas son {8/8}!' ] } ]
  },
  letrero3: {
    nombre: 'Letrero',
    charlas: [ { texto: [ 'Noroeste: bosque de pinos. Oeste: lago. Este: puerta lunar. Norte: cueva. Sur: muelle.' ] } ]
  }
});

Object.assign(JUEGO.datos.textos, {
  tutorialLlenar: [
    '¡Este enemigo está incompleto! Aquí tus rayos no quitan: AGREGAN partes.',
    'Mira cuánto tiene y piensa cuánto le falta para ser 1.',
    'Si te pasas de 1, se derrama y pierde una parte.' ],
  tutorialCristal: [
    'El cristal partió tus rayos igual que a este enemigo.',
    'Fíjate en los números de tus rayos: cambian con cada rival.' ]
});
