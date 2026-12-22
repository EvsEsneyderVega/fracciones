/* ============================================================
   ISLA 3: ISLA DEL ENTERO (cuándo una fracción es igual a 1)
   Las letras del terreno se explican en datos/isla1.js. Aquí se usa además:
     h  hielo (el héroe resbala)
   oscuro: [columna, fila, columna, fila] es la zona de la cueva sin luz.
   Las puertas son "murales" con aspecto: 'luna'.
   ============================================================ */
JUEGO.datos.islas.isla3 = {
  nombre: 'Isla del Entero',
  musica: 'nieve',

  colores: {
    pasto: '#eef4fb', pasto2: '#d3e0ee', hoja: '#3d7f8e', hoja2: '#e6f3fa', tronco: '#6b5570', pino: true,
    camino: '#cbd6e4', camino2: '#b3c1d3', arena: '#dde6ee', arena2: '#c2cfdc',
    agua: '#2c6c9c', agua2: '#5a9ac2', espuma: '#f2fbff',
    roca: '#6c83a6', roca2: '#9db2cf', roca3: '#4a5f80', piso: '#8d97b8', piso2: '#7f8aac', techo: '#c23350'
  },
  oscuro: [21, 2, 43, 10],

  bienvenida: [
    'Llegaste a la Isla del Entero.',
    'Hace frío, y a todo le falta un pedazo: a la luna, a los muñecos de nieve, a las puertas...' ],
  dialogoFinal: [
    '¿Los completaste a TODOS? ¡Odio las cosas completas!',
    'Está bien, sabes formar 1. Pero ¿sabrás cuál fracción es mayor? Te espero en la próxima isla.' ],

  mapa: [
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~#######################~~',
    '~~~TT.....T.......TT~#pppppppppp#pppppZpppp#~~',
    '~~~...T....T...2.M..~#pppppppppp#ppCpppppCp#~~',
    '~~~....f...........T~#pppp5ppCpp#pppppppppp#~~',
    '~~~.....1.....T.....~#pppppppppp#ppppp7pppp#~~',
    '~~~T.TT.....T.......~#pppppppppp#pppppppppp#~~',
    '~~~.........TT..f...~#pcpCpppppppppCpppppCp#~~',
    '~~~..a...TT.........~#ppppppppppppppppppppp#~~',
    '~~~..............X..~######n################~~',
    '~~~T...T....T......T~~~~~~~-~~~~~#~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~-~~~~~------~~~~~#TT.......T~~',
    '~~~~~~~~~~~~~~~~-~~~~~-~~~~~~~~~~#..........~~',
    '~~~.............-.....-........T~#......f.Y.~~',
    '~~~.hhhhhhhh..T.-H....-...H.....~#.T...3....~~',
    '~~~.hhhhhThh.f..-...f.-.......M.~#..........~~',
    '~~~.hhhhhhhh....-.....-S.....f..~#...T...T..~~',
    '~~~.hh...hhh....-..L..-.........~#....T.....~~',
    '~~~.hh.e.hhh---------------------m----......~~',
    '~~~fhh...hhh..........-.....H...~#.........T~~',
    '~~~.hThhhhTh..........-..W......~#..f.......~~',
    '~~~.hhhhhhhh......T...-.........~#T.....4...~~',
    '~~~.hhhhhhhh..........-.f..f.KT.~#..........~~',
    '~~~.........M.T.......-.........~#..b....f..~~',
    '~~~~~~~~~~~~~~~~~,,,,,-,N,,,~~~~~#........M.~~',
    '~~~~~~~~~~~~~~~~~,,F,,I,,,,,~~~~~#.M..T....T~~',
    '~~~~~~~~~~~~~~~~~,,,,,,,,,,,~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~V~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~'
  ],

  entidades: {
    I: { tipo: 'inicio', piso: ',' },
    V: { tipo: 'barco', piso: '~' },
    F: { tipo: 'fogata', piso: ',' },
    S: { tipo: 'letrero', piso: '.', dialogo: 'letrero3' },
    W: { tipo: 'taller', piso: '.', juegos: ['clasificar', 'lunas', 'vaso', 'completa', 'leer', 'sumas'] },
    M: { tipo: 'recoger', piso: 'auto', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },

    N: { tipo: 'personaje', piso: ',', aspecto: 'nieves', dialogo: 'nieves' },
    K: { tipo: 'personaje', piso: '.', aspecto: 'tempano', dialogo: 'tempano' },
    L: { tipo: 'personaje', piso: '.', aspecto: 'copito', dialogo: 'copito' },

    1: { tipo: 'enemigo', piso: '.', enemigo: 'muneco', recompensa: { pieza: 'hielo1' } },
    2: { tipo: 'enemigo', piso: '.', enemigo: 'copo', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },
    3: { tipo: 'enemigo', piso: '.', enemigo: 'copoMayor', recompensa: { pieza: 'acero1' } },
    4: { tipo: 'enemigo', piso: '.', enemigo: 'munecoMayor', recompensa: { pieza: 'acero2' } },
    5: { tipo: 'enemigo', piso: 'p', enemigo: 'sombra', recompensa: { pieza: 'lunar1' } },
    7: { tipo: 'enemigo', piso: 'p', enemigo: 'eclipse', recompensa: { pieza: 'lunar3' } },

    a: { tipo: 'altar', piso: '.', retos: ['clasifica1', 'lunas1', 'clasifica2'], recompensa: { pieza: 'hielo2' } },
    b: { tipo: 'altar', piso: '.', retos: ['vaso2', 'clasifica3', 'falta1'], recompensa: { pieza: 'acero3' } },
    c: { tipo: 'altar', piso: 'p', retos: ['clasifica4', 'vaso4', 'falta2'], recompensa: { pieza: 'lunar2' } },
    /* Altar opcional, en medio del lago: una chispa más para siempre */
    e: { tipo: 'altar', piso: '.', retos: ['lunas4', 'vaso5', 'falta3'], recompensa: { chispa: 1 } },

    m: { tipo: 'mural', aspecto: 'luna', piso: '-', requiere: 'cristalPartes', retos: ['vaso1', 'lunas2'] },
    n: { tipo: 'mural', aspecto: 'luna', piso: 'p', requiere: 'farol', retos: ['lunas3', 'vaso3'] },

    X: { tipo: 'cofre', piso: '.', llave: 'hielo', recompensa: { objeto: 'cristalPartes', cantidad: 1 } },
    Y: { tipo: 'cofre', piso: '.', llave: 'acero', recompensa: { objeto: 'farol', cantidad: 1 } },
    Z: { tipo: 'cofre', piso: 'p', llave: 'lunar', recompensa: { fragmento: 3 }, final: true }
  },

  objetivos: [
    { hecho: 'hablar:nieves', texto: 'Habla con Nieves, en el muelle.' },
    { hecho: 'altar:a', texto: 'Resuelve el altar del bosque de pinos, al noroeste.' },
    { hecho: 'enemigo:1', texto: 'Completa al muñeco de nieve del bosque.' },
    { hecho: 'cofre:X', texto: 'Arma la llave de hielo y abre el cofre del bosque.' },
    { hecho: 'mural:m', texto: 'Completa la puerta lunar, al este del pueblo.' },
    { hecho: 'enemigo:3', texto: 'Completa al gran copo de las lomas.' },
    { hecho: 'enemigo:4', texto: 'Completa al muñeco gigante de las lomas.' },
    { hecho: 'altar:b', texto: 'Resuelve el altar de las lomas.' },
    { hecho: 'cofre:Y', texto: 'Arma la llave de acero y abre el cofre de las lomas.' },
    { hecho: 'mural:n', texto: 'Completa la puerta de la cueva, al norte del pueblo.' },
    { hecho: 'enemigo:5', texto: 'Completa a la sombra de la cueva.' },
    { hecho: 'altar:c', texto: 'Resuelve el altar de la cueva.' },
    { hecho: 'enemigo:7', texto: 'Enfrenta a Eclipse, la luna rota.' },
    { hecho: 'cofre:Z', texto: 'Arma la llave lunar y abre el gran cofre.' }
  ]
};
