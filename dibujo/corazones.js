/* Los corazones del héroe, que se vacían por mitades. */
{
  const { color, dibujo } = JUEGO;

  dibujo.corazon = function (c, x, y, tam, lleno) {
    const camino = () => {
      c.beginPath();
      c.moveTo(x, y + tam * 0.9);
      c.bezierCurveTo(
        x - tam * 1.5,
        y - tam * 0.1,
        x - tam * 0.8,
        y - tam * 1.15,
        x,
        y - tam * 0.35,
      );
      c.bezierCurveTo(
        x + tam * 0.8,
        y - tam * 1.15,
        x + tam * 1.5,
        y - tam * 0.1,
        x,
        y + tam * 0.9,
      );
      c.closePath();
    };
    camino();
    c.fillStyle = 'rgba(43,33,64,.55)';
    c.fill();
    c.save();
    camino();
    c.clip();
    c.fillStyle = '#ff5d73';
    c.fillRect(x - tam * 1.5, y - tam * 1.5, tam * 3 * lleno, tam * 3);
    c.restore();
    camino();
    c.strokeStyle = color.linea;
    c.lineWidth = 2;
    c.stroke();
  };
  dibujo.corazones = function (c, x, y, p) {
    for (let i = 0; i < p.corazones; i++)
      dibujo.corazon(c, x + i * 24, y, 9.5, JUEGO.limitar(p.vida - i, 0, 1));
  };
}
