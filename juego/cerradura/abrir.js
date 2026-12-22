/* Armar la llave rota con piezas que sumen 1. */
{
  const { boton, botonSuave, cerradura, el, frac } = JUEGO;

  const INICIO =
    'Arrastra o toca las piezas para ponerlas en el molde. Deben formar 1 llave entera.';
  const COMPLETA = '¡La llave está entera! Las partes juntas forman 1.';
  const SE_PASA = 'Se pasa: hay más de 1 entera. Quita o cambia una pieza.';
  const FALTA = 'Todavía queda un hueco: falta para llegar a 1 entera.';

  /* Las piezas buenas y las intrusas, siempre en el mismo desorden */
  const mezclar = ({ piezas, intrusas }) =>
    [...Object.values(piezas), ...intrusas]
      .map((f, i) => [f, JUEGO.dibujo.azar(i, 3)])
      .sort((a, b) => a[1] - b[1])
      .map(([f]) => f);

  cerradura.abrir = function (id, alAbrir) {
    const llave = JUEGO.datos.llaves[id];
    const cuenta = el('p', { class: 'cuenta', 'aria-live': 'polite' });
    const mensaje = el('p', { class: 'mensaje', 'aria-live': 'polite' });
    const botonProbar = boton('Probar llave', probar);
    let lista = false; // true cuando ya suma 1
    let dicho = INICIO; // lo último que se escribió, para volver a escucharlo

    const tablero = JUEGO.tableroPiezas({
      piezas: mezclar(llave),
      zona: () => vista,
      alCambiar() {
        decir('', '');
        contar();
      },
    });
    const vista = cerradura.vista(llave, tablero.molde);

    /* Escribe la suma: 1/4 + 2/4 = ? */
    function contar(resultado = '?') {
      const puestas = tablero.enMolde();
      const suma = puestas.flatMap((f, i) => (i ? ['+', f] : [f])).concat('=', resultado);
      vista.classList.toggle('pasada', frac.valor(tablero.suma()) > 1);
      cuenta.replaceChildren(
        ...(puestas.length ? JUEGO.operacionHTML(suma) : ['Junta piezas hasta formar 1.']),
      );
    }

    function decir(texto, clase, enVozAlta) {
      dicho = texto;
      mensaje.className = 'mensaje ' + clase;
      mensaje.replaceChildren(...JUEGO.textoHTML(texto));
      if (enVozAlta && JUEGO.audio.ajustes.voz) JUEGO.audio.decir(texto);
    }

    function escuchar() {
      if (lista) return JUEGO.audio.decir(dicho);
      const puestas = tablero.enMolde().map((f) => `{${f}}`);
      const tienes = puestas.length ? `Tienes ${puestas.join(' más ')}. ` : '';
      JUEGO.audio.decir(tienes + (dicho || INICIO));
    }

    function completar() {
      lista = true;
      contar('1');
      vista.classList.add('completa');
      tablero.bloquear();
      JUEGO.audio.sonar('bien');
      decir(COMPLETA, 'bien', true);
      botonProbar.textContent = 'Abrir el cofre';
      botonProbar.focus();
    }

    function probar() {
      if (lista) {
        cerrar();
        return alAbrir();
      }
      const suma = tablero.suma();
      if (suma.n === suma.d) return completar();
      JUEGO.audio.sonar('error');
      decir(suma.n > suma.d ? SE_PASA : FALTA, 'mal', true);
    }

    contar();
    decir(INICIO, '', true);
    const pie = el(
      'div',
      { class: 'pie' },
      mensaje,
      el('div', { class: 'fila' }, botonSuave('Escuchar', escuchar), botonProbar),
    );
    const contenido = el('div', { class: 'cerradura' }, vista, cuenta, tablero.bandeja, pie);
    const titulo = 'Arma la ' + llave.nombre.toLowerCase();
    const cerrar = JUEGO.ui.ventana(titulo, contenido, { clase: 'grande' });
  };
}
