/* Ventana que muestra una lista de retos, uno por uno. */
{
  const { boton, botonSuave, el, retos } = JUEGO;

  /* lista: nombres de los retos de las islas, retos completos o funciones que los inventan.
       alResolver se llama con cada reto; alCompletar, al terminar todos. */
  retos.abrir = function (lista, alCompletar, { titulo = 'Altar de fracciones', alResolver } = {}) {
    let i = 0;
    let resuelto = false;
    let hablado = '';
    const cuerpo = el('div', { class: 'reto' });
    const cerrar = JUEGO.ui.ventana(titulo, cuerpo, { clase: 'media' });
    function mostrar() {
      const q = lista[i];
      const r = typeof q === 'string' ? JUEGO.datos.retos[q] : typeof q === 'function' ? q() : q;
      resuelto = false;
      hablado = retos.textoVoz(r);
      const mensaje = el('p', { class: 'mensaje', 'aria-live': 'polite' });
      const seguir = boton(
        'Seguir',
        () => {
          JUEGO.audio.callar();
          if (++i < lista.length) mostrar();
          else {
            cerrar();
            alCompletar();
          }
        },
        { hidden: true },
      );
      // explicacion es opcional: reemplaza "¡Muy bien!" o la ayuda del reto
      const listo = el('span', { class: 'lugar-listo' }); // aquí va el botón "Listo" de los rompecabezas
      const zona = retos.tipos[r.tipo](r, (bien, detalle, explicacion) => {
        if (resuelto) return;
        zona.querySelectorAll('.mal').forEach((m) => m.classList.remove('mal'));
        JUEGO.audio.sonar(bien ? 'bien' : 'error');
        detalle?.classList.add(bien ? 'bien' : 'mal');
        hablado = explicacion || (bien ? '¡Muy bien!' : r.ayuda || 'Inténtalo otra vez.');
        mensaje.className = 'mensaje ' + (bien ? 'bien' : 'mal');
        mensaje.replaceChildren(...JUEGO.textoHTML(hablado));
        if (JUEGO.audio.ajustes.voz) JUEGO.audio.decir(hablado);
        if (bien) {
          resuelto = true;
          alResolver?.(r);
          zona.classList.add('resuelto');
          zona.inert = true;
          cuerpo.querySelector('.listo')?.remove();
          seguir.hidden = false;
          seguir.focus();
        }
      });
      cuerpo.replaceChildren(
        el(
          'p',
          { class: 'pregunta' },
          el('span', {}, ...JUEGO.textoHTML(r.pregunta)),
          el('span', { class: 'paso' }, `${i + 1} de ${lista.length}`),
        ),
        zona,
        el(
          'div',
          { class: 'pie' },
          mensaje,
          el(
            'div',
            { class: 'fila' },
            botonSuave('Escuchar', () => JUEGO.audio.decir(hablado)),
            listo,
            seguir,
          ),
        ),
      );
      const b = zona.querySelector('.listo');
      b ? listo.replaceWith(b) : listo.remove();
      cuerpo.querySelector('button')?.focus({ preventScroll: true });
      if (JUEGO.audio.ajustes.voz) JUEGO.audio.decir(hablado);
    }
    mostrar();
  };
}
