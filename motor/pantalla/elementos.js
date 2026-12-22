/* Los elementos fijos de index.html que usa el juego. */
{
  const buscar = (id) => document.getElementById(id);

  Object.assign(JUEGO.pantalla, {
    escenario: buscar('escenario'),
    lienzo: buscar('lienzo'),
    pincel: buscar('lienzo').getContext('2d'),
    hud: buscar('hud'),
    objetivo: buscar('objetivo'),
    botonMochila: buscar('boton-mochila'),
    botonMenu: buscar('boton-menu'),
    tactil: buscar('tactil'),
    cruceta: buscar('cruceta'),
    botonUsar: document.querySelector('#tactil-isla button'),
    botonDoble: buscar('tactil-doble'),
    capas: buscar('capas'),
    avisos: buscar('avisos'),
  });
}
