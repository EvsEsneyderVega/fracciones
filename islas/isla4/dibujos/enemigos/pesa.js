/* Pesa gruñona. */
{
  const { color, combate, dibujo } = JUEGO;

  combate.CAJAS.pesa = [42, 44]; // ancho y alto del cuerpo

  dibujo.enemigos.pesa = function (c, t, col) {
    c.beginPath();
    c.arc(0, -41, 8, 0, dibujo.TAU);
    c.strokeStyle = color.linea;
    c.lineWidth = 8;
    c.stroke();
    c.strokeStyle = col;
    c.lineWidth = 4.4;
    c.stroke();
    dibujo.poli(
      c,
      [
        [-15, -34],
        [15, -34],
        [24, 0],
        [-24, 0],
      ],
      col,
      color.linea,
      2.2,
    );
    dibujo.poli(
      c,
      [
        [-11, -30],
        [-4, -30],
        [-9, -5],
        [-17, -5],
      ],
      'rgba(255,255,255,.3)',
      null,
    );
    dibujo.ojos(c, -1, -17, 1);
    dibujo.cejas(c, -1, -23, 1);
  };
}
