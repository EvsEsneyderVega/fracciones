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
  inventario: { rayoSimple: 1 }
};

/* La Joya: tamaño de cada fragmento en doceavos. Deben sumar 12. */
JUEGO.datos.joya = { partes: 12, fragmentos: [1, 2, 1, 2, 1, 2, 1, 2] };
