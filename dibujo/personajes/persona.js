/* Dibuja a cualquier persona según su aspecto. */
{
  const { color, dibujo } = JUEGO;

  /* dir: abajo, arriba, izq, der. andar: 0 quieto, o un número que crece al caminar. */
  dibujo.persona = function (c, x, y, aspecto, dir = 'abajo', andar = 0, escala = 1) {
    const a = dibujo.aspectos[aspecto];
    const p = Math.sin(andar * 11);
    const lado = dir === 'izq' || dir === 'der';
    const atras = dir === 'arriba';
    c.save();
    c.translate(x, y);
    dibujo.sombra(c, 0, -1, 10 * escala);
    c.scale(escala * (dir === 'izq' ? -1 : 1), escala * (a.bajita ? 0.85 : 1));
    const b = andar ? Math.abs(p) * -1.4 : 0;
    dibujo.caja(
      c,
      -6 + (lado ? p * 3 : 0),
      -7 - (lado ? 0 : Math.max(0, p) * 2.4),
      5,
      7,
      2,
      color.linea,
      null,
    );
    dibujo.caja(
      c,
      1 - (lado ? p * 3 : 0),
      -7 - (lado ? 0 : Math.max(0, -p) * 2.4),
      5,
      7,
      2,
      color.linea,
      null,
    );
    c.translate(0, b);
    if (a.baston) {
      dibujo.caja(c, 11, -34, 3, 34, 1, color.tronco, color.linea, 1);
      dibujo.elipse(c, 12.5, -36, 4, 4, '#4cc9f0', color.linea, 1.2);
    }
    if (a.largo && !atras)
      dibujo.caja(c, lado ? -10 : -9.5, -27, lado ? 11 : 19, 16, 5, a.pelo, color.linea, 1.4);
    dibujo.poli(
      c,
      [
        [-6, -17],
        [6, -17],
        [8.5, -5],
        [-8.5, -5],
      ],
      a.ropa,
    );
    dibujo.elipse(c, lado ? 5 + p * 3 : -8.5, -11, 2.8, 2.8, a.piel, color.linea, 1.2);
    if (!lado) dibujo.elipse(c, 8.5, -11, 2.8, 2.8, a.piel, color.linea, 1.2);
    dibujo.elipse(c, 0, -24, 9.5, 9, a.piel);
    c.beginPath();
    if (atras) c.ellipse(0, -24.5, 10, 9.6, 0, 0, dibujo.TAU);
    else if (lado) {
      c.moveTo(5, -31.5);
      c.quadraticCurveTo(4, -25, -2, -25);
      c.lineTo(-3, -18);
      c.quadraticCurveTo(-12, -18, -10.5, -27);
      c.quadraticCurveTo(-7, -36, 5, -31.5);
    } else {
      c.moveTo(-10, -23);
      c.quadraticCurveTo(-11, -35, 0, -35);
      c.quadraticCurveTo(11, -35, 10, -23);
      c.quadraticCurveTo(7, -28, 2, -28.5);
      c.quadraticCurveTo(-5, -28, -10, -23);
    }
    c.closePath();
    dibujo.forma(c, a.pelo, color.linea, 1.4);
    if (a.largo && atras) dibujo.caja(c, -8.5, -26, 17, 15, 5, a.pelo, null);
    dibujo.caja(c, -7, -18, 14, 4.4, 2.2, a.bufanda, color.linea, 1.2);
    if (lado || atras)
      dibujo.poli(
        c,
        [
          [-5, -16],
          [-14 - Math.abs(p) * 2, -13 + p],
          [-12, -9 + p],
          [-4, -13.5],
        ],
        a.bufanda,
        color.linea,
        1.2,
      );
    if (lado) dibujo.elipse(c, 5, -23, 1.5, 2.1, color.linea, null);
    else if (!atras) {
      dibujo.elipse(c, -3.6, -23, 1.5, 2.1, color.linea, null);
      dibujo.elipse(c, 3.6, -23, 1.5, 2.1, color.linea, null);
    }
    c.restore();
  };
}
