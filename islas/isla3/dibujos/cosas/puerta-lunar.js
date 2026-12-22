/* Puerta con una luna incompleta. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.luna = function (c, x, y, t, listo) {
    // puerta de piedra con una luna incompleta
    const arco = () => {
      c.beginPath();
      c.moveTo(x - 17, y - 1);
      c.lineTo(x - 17, y - 36);
      c.arc(x, y - 36, 17, Math.PI, 0);
      c.lineTo(x + 17, y - 1);
    };
    if (!listo) {
      dibujo.sombra(c, x, y - 1, 18);
      arco();
      c.closePath();
      dibujo.forma(c, color.roca2, color.linea, 2);
    } else {
      arco();
      c.strokeStyle = color.linea;
      c.lineWidth = 7;
      c.stroke();
      arco();
      c.strokeStyle = color.roca2;
      c.lineWidth = 4;
      c.stroke();
    }
    const q = y - (listo ? 54 : 30);
    const r = listo ? 7 : 10.5;
    dibujo.elipse(c, x, q, r, r, '#46507a', color.linea, 1.6);
    c.beginPath();
    c.moveTo(x, q);
    c.arc(x, q, r, -Math.PI / 2, listo ? Math.PI * 1.5 : Math.PI + Math.sin(t * 2) * 0.08);
    c.closePath();
    dibujo.forma(c, '#ffe6a0', color.linea, 1.4);
  };
}
