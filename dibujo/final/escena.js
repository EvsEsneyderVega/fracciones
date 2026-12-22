/* El héroe con el fragmento recuperado, frente a Quebranto. */
{
  const { color, dibujo } = JUEGO;

  dibujo.final = function (c, t, fragmento) {
    dibujo.cuadros.islas(c, 9 + t * 0.2);
    dibujo.hechicero(c, 470, 220, t, 1.4);
    dibujo.persona(c, 150, 262, JUEGO.partida.heroe, 'der', 0, 2.2);
    c.save();
    c.translate(150, 150 + Math.sin(t * 2) * 4);
    const punta = [
      [0, 16],
      [-9, -14],
      [9, -14],
    ];
    dibujo.poli(c, punta, color.joya[fragmento - 1], color.linea, 2);
    c.restore();
  };
}
