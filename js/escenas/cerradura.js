/* CERRADURA: armar la llave rota con piezas que sumen exactamente 1.
   Las piezas se arrastran al molde o se tocan. El ancho de cada una es su fracción. */
JUEGO.cerradura = (() => {
  const { el } = JUEGO, F = JUEGO.frac;

  function abrir(id, alAbrir) {
    const llave = JUEGO.datos.llaves[id];
    const piezas = [...Object.values(llave.piezas), ...llave.intrusas].map((f, i) => [f, JUEGO.dibujo.azar(i, 3)]).sort((a, b) => a[1] - b[1]).map(p => p[0]);
    const cuenta = el('p', { class: 'cuenta', 'aria-live': 'polite' });
    const mensaje = el('p', { class: 'mensaje', 'aria-live': 'polite' });
    const boton = el('button', { class: 'boton', type: 'button', onclick: probar }, 'Probar llave');
    const INICIO = 'Arrastra o toca las piezas para ponerlas en el molde. Deben formar 1 llave entera.';
    let lista = false, hablado = INICIO;

    const tablero = JUEGO.tableroPiezas({ piezas, zona: () => vista, alCambiar() { decir('', ''); contar(); } });
    const vista = el('div', { class: 'llave', style: `--metal:${llave.color};--brillo:${llave.brillo}` },
      el('div', { class: 'llave-cabeza' }),
      el('div', { class: 'llave-cuerpo' }, el('div', { class: 'hueco' }, el('span', {}, '1 entera')), tablero.molde, el('div', { class: 'marca', 'aria-hidden': 'true' }, '1')));

    function operacion(resultado) { return tablero.enMolde().flatMap((f, i) => i ? ['+', f] : [f]).concat('=', resultado); }
    function contar(resultado = '?') {
      vista.classList.toggle('pasada', F.valor(tablero.suma()) > 1);
      cuenta.replaceChildren(...(tablero.enMolde().length ? JUEGO.operacionHTML(operacion(resultado)) : ['Junta piezas hasta formar 1.']));
    }
    function decir(texto, clase, leer) {
      hablado = texto; mensaje.className = 'mensaje ' + clase; mensaje.replaceChildren(...JUEGO.textoHTML(texto));
      if (leer && JUEGO.audio.ajustes.voz) JUEGO.audio.decir(texto);
    }
    function escuchar() {
      const v = tablero.enMolde(), suma = v.length ? 'Tienes ' + v.map(f => `{${f}}`).join(' más ') + '. ' : '';
      JUEGO.audio.decir(lista ? hablado : suma + (hablado || INICIO));
    }
    function probar() {
      if (lista) { cerrar(); return alAbrir(); }
      const s = tablero.suma();
      if (s.n === s.d) {
        lista = true; contar('1'); vista.classList.add('completa'); tablero.bloquear(); JUEGO.audio.sonar('bien');
        decir('¡La llave está entera! Las partes juntas forman 1.', 'bien', true); boton.textContent = 'Abrir el cofre'; boton.focus();
      } else { JUEGO.audio.sonar('error'); decir(s.n > s.d ? 'Se pasa: hay más de 1 entera. Quita o cambia una pieza.' : 'Todavía queda un hueco: falta para llegar a 1 entera.', 'mal', true); }
    }
    contar(); decir(INICIO, '', true);
    const cerrar = JUEGO.ui.ventana('Arma la ' + llave.nombre.toLowerCase(), el('div', { class: 'cerradura' }, vista, cuenta, tablero.bandeja,
      el('div', { class: 'pie' }, mensaje, el('div', { class: 'fila' }, el('button', { class: 'boton suave', type: 'button', onclick: escuchar }, 'Escuchar'), boton))), { clase: 'grande' });
  }
  return { abrir };
})();
