/* TALLER: elegir qué practicar, jugar rondas y subir de nivel. Se ajusta en datos/taller.js */
JUEGO.taller = (() => {
  const { el } = JUEGO, T = JUEGO.datos.taller;
  const resueltos = id => JUEGO.partida.taller[id] || 0;
  const nivel = id => Math.min(T.niveles.length, 1 + Math.floor(resueltos(id) / T.subirCada));
  let anterior = '';

  function nuevo(id) {                       // evita repetir el mismo ejercicio dos veces seguidas
    let r, clave, n = 0;
    do { r = JUEGO.generador.crear(T.juegos[id].tipo, nivel(id)); clave = JSON.stringify([r.objetivo, r.dejar, r.operacion, r.piezas, r.figura, r.figuras, r.pedidos, r.tarjetas, r.lunas, r.inicio, r.jarras, r.a, r.b, r.fracciones]); } while (clave === anterior && ++n < 8);
    anterior = clave; return r;
  }
  let juegos = T.juegosIniciales;
  function abrir(lista = T.juegosIniciales) {
    juegos = lista;
    const cerrar = JUEGO.ui.ventana(T.nombre, el('div', { class: 'taller' }, el('p', {}, '¿Qué quieres practicar?'),
      el('div', { class: 'taller-juegos' }, juegos.map(id => [id, T.juegos[id]]).map(([id, j]) => el('button', { type: 'button', class: 'taller-juego', onclick: () => { cerrar(); jugar(id); } },
        el('strong', {}, j.nombre), el('span', {}, j.texto), el('small', {}, `Nivel ${nivel(id)} de ${T.niveles.length}. Resueltos: ${resueltos(id)}`)))) ), { clase: 'media' });
  }
  function jugar(id) {
    const antes = nivel(id);
    JUEGO.retos.abrir(Array.from({ length: T.porRonda }, () => () => nuevo(id)), () => terminar(id, antes), {
      titulo: 'Taller: ' + T.juegos[id].nombre, alResolver() { JUEGO.partida.taller[id] = resueltos(id) + 1; JUEGO.guardado.guardar(false); }
    });
  }
  function terminar(id, antes) {
    const p = JUEGO.partida, premio = (p.inventario[T.premio.objeto] || 0) < T.premioMaximo ? JUEGO.inventario.dar(T.premio) + '.' : '';
    JUEGO.guardado.guardar(false); JUEGO.audio.sonar('premio');
    const texto = nivel(id) > antes ? `¡Subiste al nivel ${nivel(id)}!` : '¡Terminaste la ronda!';
    const cerrar = JUEGO.ui.ventana(texto, [el('p', {}, `Llevas ${resueltos(id)} ejercicios resueltos en ${T.juegos[id].nombre.toLowerCase()}. ${premio}`),
      el('div', { class: 'fila' }, el('button', { class: 'boton', type: 'button', onclick: () => { cerrar(); jugar(id); } }, 'Otra ronda'),
        el('button', { class: 'boton suave', type: 'button', onclick: () => { cerrar(); abrir(juegos); } }, 'Cambiar de juego'), el('button', { class: 'boton suave', type: 'button', onclick: () => cerrar() }, 'Salir'))], { clase: 'pequena' });
    if (JUEGO.audio.ajustes.voz) JUEGO.audio.decir(texto);
  }
  return { abrir, nivel };
})();
