/* Pintar tantas partes como pide la fracción. */
{
  const { boton, el, retos } = JUEGO;

  retos.tipos.pintar = function (r, responder) {
    let n = 0;
    const quiero = JUEGO.frac.leer(r.objetivo).n;
    return el(
      'div',
      {},
      el(
        'div',
        { class: 'figura-grande tocable' },
        JUEGO.figura({ forma: r.forma, partes: r.partes }, (k) => {
          n = k;
          JUEGO.audio.sonar('encajar');
        }),
      ),
      el(
        'div',
        { class: 'fila centro' },
        boton('Listo', () => responder(n === quiero)),
      ),
    );
  };
}
