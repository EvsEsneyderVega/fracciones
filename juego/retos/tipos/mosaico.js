/* Encajar figuras hasta llenar la tabla.
   r: { ancho, alto, piezas: [['XX', 'X.'], ...] } */
{
  const { el, retos } = JUEGO;

  /* La suma de las piezas puestas: 2/6 + 4/6 = 6/6 = 1 */
  function operacion(puestas, total) {
    if (!puestas.length) return ['Llena la tabla con las piezas.'];
    const suma = puestas.reduce((s, p) => s + p.n, 0);
    const partes = puestas.flatMap((p, i) => [...(i ? ['+'] : []), `${p.n}/${total}`]);
    const final = suma === total ? ['=', '1'] : [];
    return JUEGO.operacionHTML([...partes, '=', `${suma}/${total}`, ...final]);
  }

  retos.tipos.mosaico = function (r, responder) {
    const { ancho, alto } = r;
    const total = ancho * alto;
    const tabla = retos.tablaMosaico(ancho, alto);
    const cuenta = el('p', { class: 'cuenta', 'aria-live': 'polite' });
    const bandeja = el('div', { class: 'bandeja' });
    let elegida = null;
    let listo = false;

    /* ---------- Lo que se ve ---------- */
    const casillas = Array.from({ length: total }, (_, i) =>
      el('button', {
        type: 'button',
        class: 'celda',
        'aria-label': `Fila ${Math.floor(i / ancho) + 1}, columna ${(i % ancho) + 1}`,
        onclick: () => tocarCasilla(i),
      }),
    );
    const vista = el('div', { class: 'tabla', style: `--w:${ancho};--h:${alto}` }, casillas);
    const piezas = r.piezas.map((filas, k) => {
      const pieza = retos.piezaMosaico(filas, total, JUEGO.color.joya[k % 8]);
      hacerMovible(pieza);
      bandeja.append(pieza.nodo);
      return pieza;
    });

    /* ---------- Lo que pasa al tocar y arrastrar ---------- */
    function hacerMovible(pieza) {
      JUEGO.arrastrar(pieza.nodo, {
        activo: () => !listo,
        alSoltar(x, y, caja) {
          const primera = casillas[0].getBoundingClientRect();
          const col = Math.round((caja.left - primera.left) / primera.width);
          const fil = Math.round((caja.top - primera.top) / primera.height);
          if (JUEGO.estaDentro(x, y, vista, 30)) colocar(pieza, col, fil);
          else if (pieza.puesta) devolver(pieza);
        },
        alTocar() {
          if (pieza.puesta) return devolver(pieza);
          elegir(elegida === pieza ? null : pieza);
        },
      });
    }

    function elegir(pieza) {
      elegida = pieza;
      piezas.forEach((p) => p.nodo.classList.toggle('elegida', p === pieza));
      vista.classList.toggle('esperando', !!pieza);
      if (pieza) JUEGO.audio.sonar('boton');
    }

    function tocarCasilla(i) {
      if (!elegida) return;
      const lugar = tabla.lugarPara(elegida, i);
      if (lugar) colocar(elegida, ...lugar);
      else JUEGO.audio.sonar('error');
    }

    function colocar(pieza, col, fil) {
      if (!tabla.cabe(pieza, col, fil)) return JUEGO.audio.sonar('error');
      tabla.poner(pieza, col, fil);
      pieza.puesta = true;
      pieza.nodo.style.setProperty('--px', col);
      pieza.nodo.style.setProperty('--py', fil);
      pieza.nodo.classList.add('puesta');
      vista.append(pieza.nodo);
      elegir(null);
      JUEGO.audio.sonar('encajar');
      contar();
    }

    function devolver(pieza) {
      tabla.quitar(pieza);
      pieza.puesta = false;
      pieza.nodo.classList.remove('puesta');
      bandeja.append(pieza.nodo);
      JUEGO.audio.sonar('encajar');
      contar();
    }

    function contar() {
      const puestas = piezas.filter((p) => p.puesta);
      cuenta.replaceChildren(...operacion(puestas, total));
      if (puestas.reduce((s, p) => s + p.n, 0) < total) return;
      listo = true;
      const suma = puestas.map((p) => `{${p.n}/${total}}`).join(' + ');
      responder(true, null, `¡Encajó todo! ${suma} = {${total}/${total}}, que es 1 entero.`);
    }

    contar();
    const mesa = el('div', { class: 'mosaico-mesa' }, vista, bandeja);
    return el('div', { class: 'rompe mosaico' }, mesa, cuenta);
  };
}
