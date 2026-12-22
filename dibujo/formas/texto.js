/* Letras y fracciones escritas sobre el lienzo. */
{
  const { color, dibujo } = JUEGO;

  dibujo.texto = function (
    c,
    t,
    x,
    y,
    { tam = 12, color: tono = '#fff', borde = color.linea, alinear = 'center', grueso = 3 } = {},
  ) {
    c.font = `700 ${tam}px Andika, sans-serif`;
    c.textAlign = alinear;
    c.textBaseline = 'middle';
    c.lineJoin = 'round';
    if (borde) {
      c.strokeStyle = borde;
      c.lineWidth = grueso;
      c.strokeText(t, x, y);
    }
    c.fillStyle = tono;
    c.fillText(t, x, y);
  };

  /* Fracción con raya horizontal, centrada en x, y */
  dibujo.fraccion = function (c, f, x, y, op = {}) {
    const tam = op.tam || 14;
    if (f.d === 1) return dibujo.texto(c, String(f.n), x, y, op);
    c.strokeStyle = op.borde === null ? 'transparent' : op.borde || color.linea;
    c.lineWidth = 4;
    c.lineCap = 'round';
    const w = tam * (String(Math.max(f.n, f.d)).length > 1 ? 0.75 : 0.45);
    c.beginPath();
    c.moveTo(x - w, y);
    c.lineTo(x + w, y);
    c.stroke();
    dibujo.texto(c, String(f.n), x, y - tam * 0.62, op);
    dibujo.texto(c, String(f.d), x, y + tam * 0.7, op);
    c.strokeStyle = op.color || '#fff';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(x - w, y);
    c.lineTo(x + w, y);
    c.stroke();
  };
}
