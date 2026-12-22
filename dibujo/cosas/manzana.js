/* Media manzana. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.manzana = function (c, x, y, t) {
    const o = Math.sin(t * 3 + x) * 1.6;
    dibujo.sombra(c, x, y - 4, 7);
    y += o;
    c.beginPath();
    c.arc(x + 3, y - 13, 9, Math.PI * 0.5, Math.PI * 1.5);
    c.closePath();
    dibujo.forma(c, '#e5484d');
    c.beginPath();
    c.ellipse(x + 3, y - 13, 3.4, 7, 0, Math.PI * 0.5, Math.PI * 1.5);
    c.closePath();
    dibujo.forma(c, '#fff4d9', null);
    c.beginPath();
    c.moveTo(x + 2, y - 22);
    c.lineTo(x + 4, y - 27);
    c.strokeStyle = color.linea;
    c.lineWidth = 2;
    c.stroke();
  };
}
