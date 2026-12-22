/* DIÁLOGOS DE LA ISLA 2. Funcionan igual que los de datos/textos.js */
Object.assign(JUEGO.datos.dialogos, {
  acuarela: {
    nombre: 'Acuarela, la pintora',
    charlas: [
      { despues: 'cofre:Z', texto: [
        '¡Mira cómo brillan los colores! Gracias a ti, la isla volvió a pintarse.',
        'Ya tienes otro pedazo de la Joya. Tu barco te espera.' ] },
      { despues: 'cofre:Y', texto: [
        'Con esa paleta puedes usar varios colores a la vez.',
        'El mural de la galería está al este del pueblo. Adentro vive el Gran Borrón. ¡Cuidado con su lluvia de tinta!' ] },
      { despues: 'cofre:X', texto: [
        '¡Encontraste mi pincel! Los murales grises se abren cuando pintas la fracción que piden.',
        'Hay uno al sur, al final del camino. Lleva al jardín.' ] },
      { despues: 'hablar:acuarela', texto: [
        'Para leer una figura, primero cuenta TODAS las partes iguales: ese número va abajo.',
        'Después cuenta las pintadas: ese número va arriba.' ] },
      { texto: [
        '¡Un visitante! Soy Acuarela. Quebranto pasó por aquí y borró los colores y los números.',
        'Por eso los enemigos de esta isla no muestran su vida con números. Tendrás que leer la figura.',
        'Abajo va el total de partes iguales. Arriba, las que están pintadas.',
        'Perdí mi pincel mágico en el bosque rosado, al norte. ¿Me ayudas a buscarlo?' ] }
    ]
  },
  oleo: {
    nombre: 'Óleo, el maestro',
    charlas: [
      { despues: 'mural:m', texto: [
        '¡Qué buen trazo! Dicen que al sur del jardín hay un altar escondido entre los árboles.',
        'Quien lo resuelve gana un corazón más.' ] },
      { texto: [
        'Un cuadro partido en 5 partes iguales, con 3 pintadas, muestra {3/5}.',
        'Da igual cuáles partes pintes: lo que importa es cuántas son.' ] }
    ]
  },
  tiza: {
    nombre: 'Tiza',
    charlas: [
      { texto: [
        'Yo practico en el taller, el del toldo de rayas. ¡Mi juego favorito es el de las parejas!',
        'Los marcos embrujados desaparecen. Espera a que se vean bien para dispararles.' ] }
    ]
  },
  letrero2: {
    nombre: 'Letrero',
    charlas: [ { texto: [ 'Norte: bosque rosado. Sur: jardín. Este: galería. Oeste: muelle.' ] } ]
  }
});

Object.assign(JUEGO.datos.textos, {
  tutorialLectura: [
    '¡Los números se borraron! La vida de este enemigo es una figura.',
    'Cuenta todas las partes y luego las pintadas. Así sabrás qué fracción le queda.',
    'Recuerda: hay que dejarlo justo en 0, sin pasarse.' ]
});
