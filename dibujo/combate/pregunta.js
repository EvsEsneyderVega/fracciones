/* Duelo de comparación: aciertos que faltan, lo que piden y las dos fracciones. */
{
  const { color, combate, dibujo, frac, pelea } = JUEGO;

  const TEXTO = { tam: 15, color: color.linea, borde: null };

  function aciertosQueFaltan(c, x) {
    const { max, vida } = pelea.enemigo;
    for (let i = 0; i < max; i++) {
      const relleno = i < vida ? '#ff5d73' : '#fff4d9';
      dibujo.caja(c, x - max * 11 + i * 22, 22, 22, 10, 0, relleno, color.linea, 1.8);
    }
  }

  function loQuePiden(c, x) {
    const mayor = pelea.ficha.regla[pelea.ronda] === 'mayor';
    const tinta = mayor ? '#c23350' : '#1f6f8f';
    dibujo.caja(c, x - 112, 40, 224, 48, 12, '#fff4d9', color.linea, 2.2);
    dibujo.texto(c, 'Dispara la', x, 55, { ...TEXTO, tam: 11 });
    dibujo.texto(c, mayor ? 'MAYOR' : 'MENOR', x, 72, { ...TEXTO, tam: 16, color: tinta });
  }

  /* Cada fracción va del mismo lado que su botón. En teclado, Z está a la izquierda. */
  function opcion(c, x, boton) {
    const { tactil } = JUEGO.entrada;
    const izquierda = tactil ? boton === 2 : boton === 1;
    const cx = x + (izquierda ? -82 : 82);
    dibujo.elipse(c, cx, 64, 19, 19, boton === 1 ? '#ff8f5a' : '#4cc9d8', color.linea, 2);
    dibujo.fraccion(c, combate.valorRayo(boton), cx, 64, { ...TEXTO, tam: 14 });
    if (tactil) return;
    const tecla = boton === 1 ? 'Z' : 'X';
    dibujo.texto(c, tecla, cx + (izquierda ? 26 : -26), 78, { ...TEXTO, tam: 10 });
  }

  function respuesta(c, x, { comparo, t }) {
    const { x: a, y: b, bien } = comparo;
    const signo = frac.valor(a) > frac.valor(b) ? '>' : '<';
    c.globalAlpha = Math.min(1, t * 2.5); // se desvanece al final
    dibujo.caja(c, x - 96, 94, 192, 44, 10, bien ? '#bfe6b4' : '#ffd0d2', color.linea, 2);
    dibujo.fraccion(c, a, x - 72, 116, TEXTO);
    dibujo.texto(c, signo, x - 46, 116, { ...TEXTO, tam: 18 });
    dibujo.fraccion(c, b, x - 20, 116, TEXTO);
    dibujo.texto(c, bien ? '¡Bien!' : 'Se recupera', x + 44, 116, { ...TEXTO, tam: 12 });
    c.globalAlpha = 1;
  }

  dibujo.combate.pregunta = function (c, x) {
    const { estado, operacion } = pelea;
    aciertosQueFaltan(c, x);
    if (estado !== 'pelea' && estado !== 'inicio' && !operacion) return;
    loQuePiden(c, x);
    if (estado !== 'cambio' && estado !== 'victoria') for (const b of [1, 2]) opcion(c, x, b);
    if (operacion?.comparo) respuesta(c, x, operacion);
  };
}
