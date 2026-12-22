/* ============================================================
   ISLA 4: ISLA DE LA BALANZA (comparar fracciones)
   Las letras del terreno se explican en datos/isla1.js.
   Entidad nueva, "resorte": un hongo que lanza al héroe hasta otro.
     hacia: la letra del hongo donde cae     requiere: objeto que hace falta
   Las puertas son "murales" con aspecto: 'balanza'.
   ============================================================ */
JUEGO.datos.islas.isla4 = {
  nombre: 'Isla de la Balanza',
  musica: 'balanza',

  colores: {
    pasto: '#c8b5e6', pasto2: '#b09ad4', hoja: '#e0566f', hoja2: '#fff4d9', arbol: 'hongo', tronco: '#8a5f6b',
    camino: '#f6e3bd', camino2: '#e2c894', arena: '#f6e3bd', arena2: '#e2c894',
    agua: '#37629e', agua2: '#5c86bf', espuma: '#e6efff',
    roca: '#8d6f9c', roca2: '#b697c2', roca3: '#654c78', piso: '#ecdcb9', piso2: '#dfcb9f', techo: '#e09a3a'
  },

  bienvenida: [
    'Llegaste a la Isla de la Balanza.',
    'El gran mercado está vacío: Quebranto desniveló todas las balanzas y ya nadie sabe qué pesa más.' ],
  dialogoFinal: [
    '¡Mi desnivel! ¿Cómo supiste cuál era mayor?',
    'Bah. En la próxima isla hay fracciones que se ven distintas... y valen lo mismo. ¡A ver si las reconoces!' ],

  mapa: [
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~#####################~',
    '~~~TT.....f......X.T~~~~#ppppppppp#ppppppppp#~',
    '~~~.....T....TT.....~~~~#ppppppppp#ppppZpppp#~',
    '~~~.M......f.....T..~~~~#ppCppppCp#pCpppppCp#~',
    '~~~...T.............~~~~#ppppp5ppp#ppppppppp#~',
    '~~~T........T...2...~~~~#pppppppppmppppppppp#~',
    '~~~..f1......T....T.~~~~#ppppppppp#pppp7pppp#~',
    '~~~........a........~~~~#ppCppppCp#ppppppppp#~',
    '~~~...T..-......f...~~~~#pcppppppp#pCpppppCp#~',
    '~~~T.....-....T...M.~~~~#ppppppppp#ppppppppp#~',
    '~~~......-.........T~~~~####n################~',
    '~~~~TTTTT-TTTTTTTTTT~~~~~~~~-~~~~~~~~~~~~~~~~~',
    '~~~~.....-...........~~~~~~~-~~~~~~~~~~~~~~~~~',
    '~~~~.T...-..f.H....T.~~~~T..-...T~~~~~~~~~~~~~',
    '~~~~.H...-.......Wf..~~~~...-3...~~~~~~~~~~~~~',
    '~~~~.....-..L........~~~~...-..f.~~~~~~~~~~~~~',
    '~~~~.....-----------q~~~~r---...s~~~~~~~~~~~~~',
    '~~~~.....-.S.........~~~~......b.~~~~~~~~~~~~~',
    '~~~~...f.-..H.f.K....~~~~.f......~~~~~~~~~~~~~',
    '~~~~.T...-.......T...~~~~T.v....T~~T.......T~~',
    '~~~~.....-.....M.....~~~~~~~~~~~~~~.....T...~~',
    '~~~~,,,,,-,,,,,~~~~~~~~~~~~~~~~~~~~...f4....~~',
    '~~~~,P,N,-,,,P,~~~~~~~~T...w..T~~~~t........~~',
    '~~~~,,,,,-,,,,,~~~~~~~~.....f..~~~~....T....~~',
    '~~~~,,,,,I,,F,,~~~~~~~~........~~~~......f..~~',
    '~~~~,,,,,,,,,,,~~~~~~~~.fe...M.~~~~..M....Y.~~',
    '~~~~~~~~~~~~~~~~~~~~~~~.......T~~~~.T......T~~',
    '~~~~~~~~~V~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~'
  ],

  entidades: {
    I: { tipo: 'inicio', piso: ',' },
    V: { tipo: 'barco', piso: '~' },
    F: { tipo: 'fogata', piso: ',' },
    S: { tipo: 'letrero', piso: '.', dialogo: 'letrero4' },
    W: { tipo: 'taller', piso: '.', juegos: ['comparar', 'ordenar', 'recta', 'clasificar', 'parejas', 'restas'] },
    M: { tipo: 'recoger', piso: 'auto', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },

    N: { tipo: 'personaje', piso: ',', aspecto: 'romana', dialogo: 'romana' },
    K: { tipo: 'personaje', piso: '.', aspecto: 'quilate', dialogo: 'quilate' },
    L: { tipo: 'personaje', piso: '.', aspecto: 'gramo', dialogo: 'gramo' },

    1: { tipo: 'enemigo', piso: '.', enemigo: 'hongo', recompensa: { pieza: 'ambar1' } },
    2: { tipo: 'enemigo', piso: '.', enemigo: 'polilla', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },
    3: { tipo: 'enemigo', piso: '.', enemigo: 'hongoMayor', recompensa: { pieza: 'coral1' } },
    4: { tipo: 'enemigo', piso: '.', enemigo: 'pesa', recompensa: { pieza: 'coral2' } },
    5: { tipo: 'enemigo', piso: 'p', enemigo: 'polillaMayor', recompensa: { pieza: 'real1' } },
    7: { tipo: 'enemigo', piso: 'p', enemigo: 'desnivel', recompensa: { pieza: 'real3' } },

    a: { tipo: 'altar', piso: '.', retos: ['compara1', 'compara2', 'ordena1'], recompensa: { pieza: 'ambar2' } },
    b: { tipo: 'altar', piso: '.', retos: ['recta1', 'compara3', 'ordena2'], recompensa: { pieza: 'coral3' } },
    c: { tipo: 'altar', piso: 'p', retos: ['ordena5', 'compara7', 'recta4'], recompensa: { pieza: 'real2' } },
    /* Altar opcional, en el islote del sur: un corazón más */
    e: { tipo: 'altar', piso: '.', retos: ['ordena4', 'recta3', 'compara6'], recompensa: { corazon: 1 } },

    /* Hongos saltarines, por parejas */
    q: { tipo: 'resorte', piso: '-', hacia: 'r', requiere: 'botas' },
    r: { tipo: 'resorte', piso: '-', hacia: 'q', requiere: 'botas' },
    s: { tipo: 'resorte', piso: '.', hacia: 't', requiere: 'botas' },
    t: { tipo: 'resorte', piso: '.', hacia: 's', requiere: 'botas' },
    v: { tipo: 'resorte', piso: '.', hacia: 'w', requiere: 'botas' },
    w: { tipo: 'resorte', piso: '.', hacia: 'v', requiere: 'botas' },

    n: { tipo: 'mural', aspecto: 'balanza', piso: 'p', requiere: 'pesa', retos: ['compara4', 'ordena3'] },
    m: { tipo: 'mural', aspecto: 'balanza', piso: 'p', requiere: 'pesa', retos: ['recta2', 'compara5'] },

    X: { tipo: 'cofre', piso: '.', llave: 'ambar', recompensa: { objeto: 'botas', cantidad: 1 } },
    Y: { tipo: 'cofre', piso: '.', llave: 'coral', recompensa: { objeto: 'pesa', cantidad: 1 } },
    Z: { tipo: 'cofre', piso: 'p', llave: 'real', recompensa: { fragmento: 4 }, final: true }
  },

  objetivos: [
    { hecho: 'hablar:romana', texto: 'Habla con doña Romana, en el muelle.' },
    { hecho: 'altar:a', texto: 'Resuelve el altar del bosque de hongos, al norte.' },
    { hecho: 'enemigo:1', texto: 'Vence al hongo cascarrabias del bosque.' },
    { hecho: 'cofre:X', texto: 'Arma la llave de ámbar y abre el cofre del bosque.' },
    { hecho: 'enemigo:3', texto: 'Salta en el hongo celeste del este y vence al gran hongo.' },
    { hecho: 'altar:b', texto: 'Resuelve el altar del islote central.' },
    { hecho: 'enemigo:4', texto: 'Salta al islote del sureste y vence a la pesa.' },
    { hecho: 'cofre:Y', texto: 'Arma la llave de coral y abre el cofre del sureste.' },
    { hecho: 'mural:n', texto: 'Equilibra la puerta de la torre, al norte del islote central.' },
    { hecho: 'enemigo:5', texto: 'Vence a la gran polilla de la torre.' },
    { hecho: 'altar:c', texto: 'Resuelve el altar de la torre.' },
    { hecho: 'mural:m', texto: 'Equilibra la segunda puerta de la torre.' },
    { hecho: 'enemigo:7', texto: 'Enfrenta a Don Desnivel.' },
    { hecho: 'cofre:Z', texto: 'Arma la llave real y abre el gran cofre.' }
  ]
};
