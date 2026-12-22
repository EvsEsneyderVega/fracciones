/* Los disparos del enemigo. */
{
  const { color, combate, dibujo, limitar, pelea } = JUEGO;

  /* La sombra avisa dónde va a caer cada gota */
  function sombraDeLluvia(c, q) {
    const ancho = 15 * limitar(1 - Math.max(0, q.falta) * 0.6, 0.1, 1);
    dibujo.elipse(c, q.x, combate.SUELO + 4, ancho, 4, 'rgba(61,47,99,.55)', color.linea, 1.2);
  }

  function luna(c, q, t) {
    c.save();
    c.translate(q.x, q.y);
    c.rotate(t * 9);
    dibujo.elipse(c, 0, 0, q.r, q.r, '#46507a', color.linea, 1.8);
    c.beginPath();
    c.moveTo(0, 0);
    c.arc(0, 0, q.r, 0, Math.PI * 1.3);
    c.closePath();
    dibujo.forma(c, pelea.ficha.color, color.linea, 1.6);
    c.restore();
  }

  function onda(c, { x, y }) {
    const picos = [
      [x - 11, y],
      [x - 6, y - 15],
      [x, y - 9],
      [x + 6, y - 19],
      [x + 12, y],
    ];
    dibujo.poli(c, picos, '#ffc845', color.linea, 1.8);
  }

  function bola(c, q) {
    const relleno = q.tipo === 'bola' || q.tipo === 'lluvia' ? pelea.ficha.color : color.roca2;
    dibujo.elipse(c, q.x, q.y, q.r, q.r, relleno, color.linea, 2);
  }

  dibujo.combate.ataques = function (c, t) {
    const lunas = pelea.ataques.filter((q) => q.tipo === 'luna');
    const otros = pelea.ataques.filter((q) => q.tipo !== 'luna');
    for (const q of otros) if (q.tipo === 'lluvia') sombraDeLluvia(c, q);
    for (const q of lunas) luna(c, q, t);
    for (const q of otros) if (!(q.falta > 0)) (q.tipo === 'onda' ? onda : bola)(c, q);
  };
}
