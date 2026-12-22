/* Dos filas de cartas para unir de a dos. La usan "parejas" y "lunas". */
{
  const { el, retos } = JUEGO;

  /* Dos filas de cartas: se toca una de cada fila. pares: [{ clave, izquierda, derecha, nombre, error, alUnir }] */
  retos.emparejar = function (pares, responder, felicitacion) {
    let elegida = null;
    let hechas = 0;
    const orden = pares
      .map((_, i) => [Math.random(), i])
      .sort((a, b) => a[0] - b[0])
      .map((x) => x[1]);
    const carta = (i, lado, contenido, nombre) => {
      const b = el(
        'button',
        {
          class: 'opcion carta',
          type: 'button',
          'aria-label': nombre,
          onclick: () => tocar({ i, lado, b }),
        },
        contenido,
      );
      return b;
    };
    function tocar(c) {
      if (elegida?.b === c.b) {
        c.b.classList.remove('elegida');
        elegida = null;
        return;
      }
      if (!elegida || elegida.lado === c.lado) {
        elegida?.b.classList.remove('elegida');
        elegida = c;
        c.b.classList.add('elegida');
        return JUEGO.audio.sonar('boton');
      }
      const otra = elegida;
      const izq = c.lado === 'izq' ? c : otra;
      elegida = null;
      otra.b.classList.remove('elegida');
      if (pares[c.i].clave !== pares[otra.i].clave)
        return responder(false, null, pares[izq.i].error);
      for (const x of [c, otra]) {
        x.b.classList.add('bien');
        x.b.disabled = true;
      }
      pares[izq.i].alUnir?.(izq.b);
      JUEGO.audio.sonar('encajar');
      if (++hechas === pares.length) responder(true, null, felicitacion);
    }
    return el(
      'div',
      { class: 'rompe parejas' },
      el(
        'div',
        { class: 'opciones-reto' },
        pares.map((p, i) => carta(i, 'izq', p.izquierda, 'Figura ' + (i + 1))),
      ),
      el(
        'div',
        { class: 'opciones-reto' },
        orden.map((i) => carta(i, 'der', pares[i].derecha, pares[i].nombre)),
      ),
    );
  };
}
