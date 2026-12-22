/* OBJETOS que sirven en todas las islas. Los demás están en la carpeta de su isla. */
Object.assign(JUEGO.datos.objetos, {
  rayoSimple: {
    nombre: 'Rayo simple', icono: 'rayo', color: '#ff8f5a', ataque: '1/4', boton: 1,
    descripcion: 'Tu guante de cristal lanza un rayo que quita {1/4}. En combate: tecla Z o botón {1/4}.'
  },
  mediaManzana: {
    nombre: 'Media manzana', icono: 'manzana', color: '#e5484d',
    descripcion: '{1/2} manzana. Con dos mitades formas 1 entera y recuperas 1 corazón.',
    usar: { necesita: 2, cura: 1, texto: 'Unir {1/2} + {1/2} y comer' }
  }
});
