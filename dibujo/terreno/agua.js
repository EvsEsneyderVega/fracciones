/* Agua con olas, y espuma donde toca la orilla. */
{
  const { color, dibujo } = JUEGO;

  const { terrenos } = dibujo;

  function ola(c, { x, y, col, fil, t, r }) {
    const vaiven = Math.sin(t * 1.4 + col * 1.7 + fil) * 3;
    c.strokeStyle = color.agua2;
    c.lineWidth = 1.6;
    c.lineCap = 'round';
    if (r(1) <= 0.35) return;
    c.beginPath();
    c.arc(x + 9 + r(2) * 14 + vaiven, y + 10 + r(3) * 14, 5, Math.PI * 1.15, Math.PI * 1.85);
    c.stroke();
  }

  function espuma(c, { x, y, col, fil, t, juntoAlAgua }) {
    const { LADO } = dibujo;
    const e = 2.2 + Math.sin(t * 2 + col + fil) * 0.8;
    c.fillStyle = color.espuma;
    if (!juntoAlAgua(0, -1)) c.fillRect(x, y, LADO, e + 1.4);
    if (!juntoAlAgua(0, 1)) c.fillRect(x, y + 32 - e, LADO, e);
    if (!juntoAlAgua(-1, 0)) c.fillRect(x, y, e, LADO);
    if (!juntoAlAgua(1, 0)) c.fillRect(x + 32 - e, y, e, LADO);
  }

  terrenos['~'] = function (c, casilla) {
    c.fillStyle = color.agua;
    c.fillRect(casilla.x, casilla.y, dibujo.LADO, dibujo.LADO);
    ola(c, casilla);
    espuma(c, casilla);
  };

  terrenos.B = terrenos['~']; // debajo del puente hay agua
}
