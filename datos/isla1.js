/* ============================================================
   ISLA 1: ISLA DE LAS PARTES IGUALES
   El mapa se dibuja con letras: cambia una letra y cambia el mundo.

   TERRENO
     ~ agua          , arena        . pasto       - camino
     f flores        T árbol        P palmera     # muro de piedra
     p piso templo   C columna      H casa (ocupa 3 de ancho y 2 de alto)
     B puente roto (se arregla con el altar que diga  arregla: 'puente')
     R roca rompible (se rompe con el Martillo)

   Cualquier otra letra es un personaje, enemigo, altar o cofre y
   se explica abajo, en "entidades".
   ============================================================ */
JUEGO.datos.islas.isla1 = {
  nombre: 'Isla de las Partes Iguales',
  musica: 'isla',
  mapa: [
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~####################~~~~~~~~~~~~',
    '~~~~~~~~~~~~##pppppppZpppppppp##~~~~~~~~~~~~',
    '~~~~~~~~~~~~##pdpppCppppCppppp##~~~~~~~~~~~~',
    '~~~~~~~~~~~~##ppCppppppppppCpp##~~~~~~~~~~~~',
    '~~~~~~~~~~~~##pppppppp7ppppppp##~~~~~~~~~~~~',
    '~~~~~~~~~~~~##pppppppppppppppp##~~~~~~~~~~~~',
    '~~~~~~~~~~~~##ppCppppppppppCpp##~~~~~~~~~~~~',
    '~~~~~~~~~~~~##ppppppp5pppppppp##~~~~~~~~~~~~',
    '~~~~~~~~~~~~#########pp####################~',
    '~~~~~~~~~~~~~########RR######~~..f...ppppp#~',
    '~~TTTTTTTTTTTT.......--......~~......ppcpp#~',
    '~~Tf...f.TM.TT..H....--..H...~~...###ppppp#~',
    '~~T...a.TT..T..f.....--...f..~~..3..#ppppp#~',
    '~~T.TT......T......S.--....b.~~...........#~',
    '~~T..T....-------------------BB---..4..####~',
    '~~T.f.2.TT-------------------BB---..f..ppp#~',
    '~~TM......1.T...H....--....K.~~...#....ppp#~',
    '~~T.TTT.....T.....f..--.Wf...~~...##..#ppp#~',
    '~~T......TT.T...f....--....f.~~..f....#pYp#~',
    '~~TTX..T....T.....L..--......~~....M...ppp#~',
    '~~T.........T.,,,,,,N--,F,,,,,,P.##########~',
    '~~TTTTTTTTTTPT,,,,,,,--,,,,,,,,,,~~~~~~~~~~~',
    '~~~~~~~~~~~,,,,,,,,,,--,,,,,,,P,,~~~~~~~~~~~',
    '~~~~~~~~~~~,,M,,,,,,,--,,,,,M,,,,~~~~~~~~~~~',
    '~~~~~~~~~~~,,,P,,,,,,I,,,,,,,,,,,~~~~~~~~~~~',
    '~~~~~~~~~~~,,,,,,P,,,,,,,,,,P,,,,~~~~~~~~~~~',
    '~~~~~~~~~~~~~~,,,,,,,,,,,,,,,~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~V~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~'
  ],

  /* "piso" es el terreno que se ve debajo de la entidad.
     Con 'auto' copia el terreno de la casilla de su izquierda. */
  entidades: {
    I: { tipo: 'inicio', piso: ',' },
    V: { tipo: 'barco', piso: '~' },
    F: { tipo: 'fogata', piso: ',' },
    W: { tipo: 'taller', piso: '.' },
    S: { tipo: 'letrero', piso: '.', dialogo: 'letrero' },
    M: { tipo: 'recoger', piso: 'auto', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },

    N: { tipo: 'personaje', piso: ',', aspecto: 'numa', dialogo: 'numa' },
    K: { tipo: 'personaje', piso: '.', aspecto: 'tino', dialogo: 'tino' },
    L: { tipo: 'personaje', piso: '.', aspecto: 'lia', dialogo: 'lia' },

    /* enemigo: nombre de la ficha en datos/enemigos.js */
    1: { tipo: 'enemigo', piso: '.', enemigo: 'gota', recompensa: { pieza: 'madera1' } },
    2: { tipo: 'enemigo', piso: '.', enemigo: 'murcielago', recompensa: { objeto: 'mediaManzana', cantidad: 1 } },
    3: { tipo: 'enemigo', piso: '.', enemigo: 'erizo', recompensa: { pieza: 'bronce1' } },
    4: { tipo: 'enemigo', piso: '.', enemigo: 'murcielagoMayor', recompensa: { pieza: 'bronce2' } },
    5: { tipo: 'enemigo', piso: 'p', enemigo: 'gotaTemplo', recompensa: { pieza: 'oro1' } },
    7: { tipo: 'enemigo', piso: 'p', enemigo: 'golem', recompensa: { pieza: 'oro2' } },

    /* retos: lista de nombres de datos/retos_tercero.js */
    a: { tipo: 'altar', piso: '.', retos: ['iguales1', 'iguales2', 'iguales3'], recompensa: { pieza: 'madera2' } },
    b: { tipo: 'altar', piso: '.', retos: ['cortar2', 'cortar4'], arregla: 'puente' },
    c: { tipo: 'altar', piso: 'p', retos: ['nombre1', 'nombre2', 'pintar1', 'mosaico1'], recompensa: { pieza: 'bronce3' } },
    d: { tipo: 'altar', piso: 'p', retos: ['cortar3', 'unidad1', 'armar1', 'quitar1'], recompensa: { pieza: 'oro3' } },

    /* llave: nombre de la llave en datos/llaves.js */
    X: { tipo: 'cofre', piso: '.', llave: 'madera', recompensa: { objeto: 'rayoDoble', cantidad: 1 } },
    Y: { tipo: 'cofre', piso: 'p', llave: 'bronce', recompensa: { objeto: 'martillo', cantidad: 1 } },
    Z: { tipo: 'cofre', piso: 'p', llave: 'oro', recompensa: { fragmento: 1 }, final: true }
  },

  /* Se muestra el primer objetivo que todavía no se haya cumplido.
     "hecho" es lo que lo marca como cumplido. */
  objetivos: [
    { hecho: 'hablar:numa', texto: 'Habla con Numa, en la playa.' },
    { hecho: 'altar:a', texto: 'Busca el altar del bosque, al oeste.' },
    { hecho: 'enemigo:1', texto: 'Vence a la gota del bosque.' },
    { hecho: 'cofre:X', texto: 'Arma la llave de madera y abre el cofre del bosque.' },
    { hecho: 'altar:b', texto: 'Arregla el puente del este con el altar del río.' },
    { hecho: 'enemigo:3', texto: 'Cruza el puente y vence al erizo de las ruinas.' },
    { hecho: 'enemigo:4', texto: 'Vence al gran murciélago de las ruinas.' },
    { hecho: 'altar:c', texto: 'Resuelve el altar de las ruinas.' },
    { hecho: 'cofre:Y', texto: 'Arma la llave de bronce y abre el cofre de las ruinas.' },
    { hecho: 'rocas', texto: 'Rompe las rocas del templo, al norte de la aldea.' },
    { hecho: 'enemigo:5', texto: 'Vence a la gota del templo.' },
    { hecho: 'altar:d', texto: 'Resuelve el altar del templo.' },
    { hecho: 'enemigo:7', texto: 'Enfrenta al Gólem guardián.' },
    { hecho: 'cofre:Z', texto: 'Arma la llave de oro y abre el gran cofre.' }
  ]
};
