/* ============================================================
   OBJETOS DEL INVENTARIO
   ataque   -> fracción que quita en combate
   boton    -> 1 (Z o J) o 2 (X o K)
   usar     -> qué pasa al usarlo desde la mochila:
               necesita: cuántos gasta, cura: corazones que recupera
   ============================================================ */
JUEGO.datos.objetos = {
  rayoSimple: {
    nombre: 'Rayo simple', icono: 'rayo', color: '#ff8f5a', ataque: '1/4', boton: 1,
    descripcion: 'Tu guante de cristal lanza un rayo que quita {1/4}. En combate: tecla Z o botón {1/4}.'
  },
  rayoDoble: {
    nombre: 'Rayo doble', icono: 'rayo', color: '#4cc9d8', ataque: '2/4', boton: 2,
    descripcion: 'Un rayo más fuerte: quita {2/4}, que es lo mismo que {1/2}. En combate: tecla X o botón {2/4}.'
  },
  martillo: {
    nombre: 'Martillo de piedra', icono: 'martillo', color: '#8f88a8',
    descripcion: 'Rompe las rocas que tapan el camino. Acércate a una y presiona Espacio.'
  },
  pincel: {
    nombre: 'Pincel mágico', icono: 'pincel', color: '#ff5d73',
    descripcion: 'Devuelve el color a los murales grises. Acércate a uno y pinta la fracción que pide.'
  },
  paleta: {
    nombre: 'Paleta de colores', icono: 'paleta', color: '#e0a868',
    descripcion: 'Permite pintar con varios colores a la vez. Abre el mural de la galería.'
  },
  cristalPartes: {
    nombre: 'Cristal de partes', icono: 'cristal', color: '#4cc9f0',
    descripcion: 'Tus rayos se parten igual que el enemigo: el simple vale 1 de sus partes y el doble vale 2.'
  },
  farol: {
    nombre: 'Farol', icono: 'farol', color: '#ffc845',
    descripcion: 'Alumbra los lugares oscuros. Con él puedes entrar a la cueva del norte.'
  },
  botas: {
    nombre: 'Botas de salto', icono: 'botas', color: '#e0566f',
    descripcion: 'Con ellas, los hongos saltarines te lanzan de un islote a otro. Acércate a un hongo celeste.'
  },
  pesa: {
    nombre: 'Pesa dorada', icono: 'pesa', color: '#ffc845',
    descripcion: 'Sirve para equilibrar las puertas con balanza de la torre.'
  },
  mediaManzana: {
    nombre: 'Media manzana', icono: 'manzana', color: '#e5484d',
    descripcion: '{1/2} manzana. Con dos mitades formas 1 entera y recuperas 1 corazón.',
    usar: { necesita: 2, cura: 1, texto: 'Unir {1/2} + {1/2} y comer' }
  }
};

/* Con qué empieza una partida nueva */
JUEGO.datos.inicio = {
  isla: 'isla1',
  corazones: 3,
  dificultad: 'normal',          // facil, normal o dificil
  inventario: { rayoSimple: 1 }
};

/* La Joya: tamaño de cada fragmento en doceavos. Deben sumar 12. */
JUEGO.datos.joya = { partes: 12, fragmentos: [1, 2, 1, 2, 1, 2, 1, 2] };
