/* Mural: gris si está cerrado, arco de colores si está abierto. */
{
  const { color, dibujo } = JUEGO;

  dibujo.cosas.mural = function (c, x, y, t, listo) {
    // gris: cerrado. Con colores: arco abierto por donde se pasa
    if (!listo) {
      dibujo.sombra(c, x, y - 1, 17);
      dibujo.caja(c, x - 17, y - 48, 34, 47, 2, color.tronco);
      dibujo.caja(c, x - 13, y - 44, 26, 36, 1, '#c9c4d0');
      c.strokeStyle = '#8f8a99';
      c.lineWidth = 1.2;
      c.beginPath();
      for (let i = 1; i < 3; i++) {
        c.moveTo(x - 13 + i * 8.7, y - 44);
        c.lineTo(x - 13 + i * 8.7, y - 8);
        c.moveTo(x - 13, y - 44 + i * 12);
        c.lineTo(x + 13, y - 44 + i * 12);
      }
      c.stroke();
      dibujo.texto(c, '?', x, y - 26 + Math.sin(t * 3) * 1.5, { tam: 17 });
    } else {
      for (const k of [-17, 12]) dibujo.caja(c, x + k, y - 48, 5, 47, 1, color.tronco);
      for (let i = 0; i < 6; i++)
        dibujo.caja(c, x - 17 + i * 5.7, y - 54, 5.7, 9, 1, color.joya[i], color.linea, 1);
    }
  };
}
