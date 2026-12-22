/* Formas básicas con relleno y contorno. */
{
  const { color, dibujo } = JUEGO;

  dibujo.forma = function (c, relleno, trazo = color.linea, grosor = 1.6) {
    if (relleno) {
      c.fillStyle = relleno;
      c.fill();
    }
    if (trazo) {
      c.strokeStyle = trazo;
      c.lineWidth = grosor;
      c.lineJoin = 'round';
      c.stroke();
    }
  };
  dibujo.elipse = (c, x, y, a, b, r, t, g) => {
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, dibujo.TAU);
    dibujo.forma(c, r, t, g);
  };
  dibujo.caja = (c, x, y, w, h, radio, r, t, g) => {
    c.beginPath();
    c.roundRect(x, y, w, h, radio);
    dibujo.forma(c, r, t, g);
  };
  dibujo.poli = (c, p, r, t, g) => {
    c.beginPath();
    p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
    c.closePath();
    dibujo.forma(c, r, t, g);
  };
  dibujo.sombra = (c, x, y, a) => dibujo.elipse(c, x, y, a, a * 0.38, 'rgba(43,33,64,.25)', null);
}
