/* Carga los estilos y el código de la lista (archivos.js), en orden, y empieza el juego.
   Funciona igual en internet y abriendo index.html con doble clic. */
{
  const direccion = (archivo) => `${archivo}?v=${VERSION}`;

  /* Si falta un archivo, se dice cuál en la pantalla */
  function avisarError(archivo) {
    const p = document.createElement('p');
    p.className = 'error-de-carga';
    p.textContent = `No se pudo cargar ${archivo}. Revisa el nombre en arranque/archivos.js`;
    document.body.append(p);
  }

  function cargarEstilo(nombre) {
    const archivo = `estilos/${nombre}.css`;
    const nodo = document.createElement('link');
    nodo.rel = 'stylesheet';
    nodo.href = direccion(archivo);
    nodo.onerror = () => avisarError(archivo);
    document.head.append(nodo);
  }

  function cargarCodigo(nombre) {
    const archivo = nombre + '.js';
    const nodo = document.createElement('script');
    nodo.async = false; // se bajan a la vez, pero se ejecutan en orden
    nodo.src = direccion(archivo);
    nodo.onerror = () => avisarError(archivo);
    document.body.append(nodo);
  }

  const enCarpeta = (carpeta, nombres) => nombres.map((nombre) => `${carpeta}/${nombre}`);
  const deIsla = ([isla, propios]) => enCarpeta(`islas/${isla}`, [...ARCHIVOS_DE_ISLA, ...propios]);

  ESTILOS.forEach(cargarEstilo);
  [
    ...enCarpeta('motor', CARPETAS.motor),
    ...enCarpeta('datos', CARPETAS.datos),
    ...enCarpeta('juego', CARPETAS.juego),
    ...enCarpeta('dibujo', CARPETAS.dibujo),
    ...Object.entries(ISLAS).flatMap(deIsla),
  ].forEach(cargarCodigo);

  // "load" llega cuando ya está todo: código, estilos y letras
  addEventListener('load', () => {
    document.querySelector('.cargando').remove();
    JUEGO.ir('titulo');
    JUEGO.empezarCiclo();
  });
}
