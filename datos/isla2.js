/* ============================================================
   ISLA 2: ISLA DE LOS PINTORES (leer y representar fracciones)
   Las letras del terreno se explican en datos/isla1.js. Aquí se usan además:
     u  charco de pintura (se puede pisar)
   Y una entidad nueva, "mural": una puerta gris que se abre pintando.
     requiere: objeto que hace falta     retos: lo que hay que pintar
   ============================================================ */
JUEGO.datos.islas.isla2 = {
  nombre: 'Isla de los Pintores',
  musica: 'pintores',

  /* Colores propios de esta isla. Los demás salen de js/motor/dibujo.js */
  colores: {
    pasto: '#a6d9b4', pasto2: '#8cc89e', hoja: '#c9517a', hoja2: '#e88aa6', tronco: '#7a5470',
    camino: '#fdf0d0', camino2: '#ecd6a4', roca: '#7d6aa8', roca2: '#a796c9', roca3: '#5b4a86',
    piso: '#e9dff2', piso2: '#dccfea', techo: '#4aa3b8'
  },

  /* Lo que se dice la primera vez que llegas */
  bienvenida: [
    'Llegaste a la Isla de los Pintores.',
    'Qué raro... faltan colores, y en los letreros no queda ni un número.' ],
  dialogoFinal: [
    '¿OTRO fragmento? ¡Yo mismo borré todos los números de esta isla!',
    'Así que sabes leer las figuras... Ya veremos qué haces cuando no te falte ninguna parte.' ],

  mapa: [
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~........T.....X.~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~..a.T.T....T.f.T~~~###############~',
    '~~~~~~~~~M..f..T.u..T.2..~~~#ppppppZpppppp#~',
    '~~~~~~~~~..u.1....f.T..u.~~~#ppCpppppppCpp#~',
    '~~~~~~~~~.T.T...T.....T.T~~~#ppppppppppppp#~',
    '~~~~~~~~~................~~~#pppppp7pppppp#~',
    '~~~~~~~~~~~~TTTTTT--TTTTTT~~#ppppppppppppp#~',
    '~~~~~~~~~~~~......-.S.....~~#ppCpppppppCpp#~',
    '~~~~~~~~~~~~.H..f.-...H...~~#ppppppppppppp#~',
    '~~~~~~~~~~~~......-.......~~##########pppp#~',
    '~~~,P,,,,,P,......-.......~~#ppppppppppppp#~',
    '~~~,,,,,,,,,f..W..-..K..f.~~#ppppppppp5ppC#~',
    '~~~,,,,,N,,,....u.-........u#ppppCpppppppp#~',
    '~V~,,I----------------------nppppppppppppp#~',
    '~~~,,,,,,,,,..u...-..u..u...#ppppppppCpppp#~',
    '~~~,M,,,,F,,.....f-...H...~~#ppcpppppppppp#~',
    '~~~P,,,P,,,,...L..-.f....M~~#ppppppppppppp#~',
    '~~~~~~~~~~~~......-.......~~###############~',
    '~~~~~~~~~~~~######m#######~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~........-....u.f..T.....~~~~~~~~~~',
    '~~~~~~~~~~.M.f....-.u........f.M.T~~~~~~~~~~',
    '~~~~~~~~~~.....f..-.....~~~.......~~~~~~~~~~',
    '~~~~~~~~~~T...3.....T...~~~..4.f..~~~~~~~~~~',
    '~~~~~~~~~~..f...~~~..T.....u......~~~~~~~~~~',
    '~~~~~~~~~~...u..~~~.T.Tf...f..f...~~~~~~~~~~',
    '~~~~~~~~~~..b........e......T...Y.~~~~~~~~~~',
    '~~~~~~~~~~T...T.......T.......u...~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~'
  ],

  entidades: {
    I: { tipo: 'inicio', piso: ',' },
    V: { tipo: 'barco', piso: '~' },
    F: { tipo: 'fogata', piso: ',' },
    S: { tipo: 'letrero', piso: '.', dialogo: 'letrero2' },
    W: { tipo: 'taller', piso: '.', juegos: ['leer', 'parejas', 'colorear', 'sumas', 'restas', 'mosaico'] },
    M: { tipo: 'recoger', piso: 'auto', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },

    N: { tipo: 'personaje', piso: ',', aspecto: 'acuarela', dialogo: 'acuarela' },
    K: { tipo: 'personaje', piso: '.', aspecto: 'oleo', dialogo: 'oleo' },
    L: { tipo: 'personaje', piso: '.', aspecto: 'tiza', dialogo: 'tiza' },

    1: { tipo: 'enemigo', piso: '.', enemigo: 'mancha', recompensa: { pieza: 'cobre1' } },
    2: { tipo: 'enemigo', piso: '.', enemigo: 'marco', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },
    3: { tipo: 'enemigo', piso: '.', enemigo: 'pincelLoco', recompensa: { pieza: 'plata1' } },
    4: { tipo: 'enemigo', piso: '.', enemigo: 'marcoDorado', recompensa: { pieza: 'plata2' } },
    5: { tipo: 'enemigo', piso: 'p', enemigo: 'manchaTinta', recompensa: { pieza: 'cristal1' } },
    7: { tipo: 'enemigo', piso: 'p', enemigo: 'borron', recompensa: { pieza: 'cristal3' } },

    a: { tipo: 'altar', piso: '.', retos: ['leer1', 'leer2', 'pareja1'], recompensa: { pieza: 'cobre2' } },
    b: { tipo: 'altar', piso: '.', retos: ['leer3', 'sinPintar1', 'pareja2'], recompensa: { pieza: 'plata3' } },
    c: { tipo: 'altar', piso: 'p', retos: ['leer4', 'colorea3', 'pareja3'], recompensa: { pieza: 'cristal2' } },
    /* Altar opcional: da un corazón más para siempre */
    e: { tipo: 'altar', piso: '.', retos: ['sinPintar2', 'colorea4', 'leer5', 'pareja4'], recompensa: { corazon: 1 } },

    m: { tipo: 'mural', piso: '-', requiere: 'pincel', retos: ['pinta1', 'pinta2'] },
    n: { tipo: 'mural', piso: 'p', requiere: 'paleta', retos: ['colorea1', 'colorea2'] },

    X: { tipo: 'cofre', piso: '.', llave: 'cobre', recompensa: { objeto: 'pincel', cantidad: 1 } },
    Y: { tipo: 'cofre', piso: '.', llave: 'plata', recompensa: { objeto: 'paleta', cantidad: 1 } },
    Z: { tipo: 'cofre', piso: 'p', llave: 'cristal', recompensa: { fragmento: 2 }, final: true }
  },

  objetivos: [
    { hecho: 'hablar:acuarela', texto: 'Habla con Acuarela, cerca del muelle.' },
    { hecho: 'altar:a', texto: 'Resuelve el altar del bosque rosado, al norte.' },
    { hecho: 'enemigo:1', texto: 'Vence a la mancha del bosque.' },
    { hecho: 'cofre:X', texto: 'Arma la llave de cobre y abre el cofre del bosque.' },
    { hecho: 'mural:m', texto: 'Pinta el mural del sur, al final del camino.' },
    { hecho: 'enemigo:3', texto: 'Vence al pincel loco del jardín.' },
    { hecho: 'altar:b', texto: 'Resuelve el altar del jardín.' },
    { hecho: 'enemigo:4', texto: 'Vence al marco dorado, al este del jardín.' },
    { hecho: 'cofre:Y', texto: 'Arma la llave de plata y abre el cofre del jardín.' },
    { hecho: 'mural:n', texto: 'Pinta el mural de la galería, al este del pueblo.' },
    { hecho: 'enemigo:5', texto: 'Vence a la mancha de tinta de la galería.' },
    { hecho: 'altar:c', texto: 'Resuelve el altar de la galería.' },
    { hecho: 'enemigo:7', texto: 'Enfrenta al Gran Borrón.' },
    { hecho: 'cofre:Z', texto: 'Arma la llave de cristal y abre el gran cofre.' }
  ]
};
