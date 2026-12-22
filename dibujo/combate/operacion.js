/* La operación que se acaba de hacer: 3/4 − 1/4 = 2/4, o el aviso de que se pasó. */
{
  const { color, combate, dibujo, pelea } = JUEGO;

  const TEXTO = { tam: 16, color: color.linea, borde: null };
  const PEQUENO = { ...TEXTO, tam: 12 };

  function sePaso(c, { antes, ataque }, y) {
    dibujo.fraccion(c, ataque, 210, y, TEXTO);
    dibujo.texto(c, 'es más que', 262, y, PEQUENO);
    dibujo.fraccion(c, antes, 314, y, TEXTO);
    dibujo.texto(c, '¡Te pasaste!', 382, y - 9, { ...PEQUENO, color: '#c23350' });
    const castigo = combate.hayQueLlenar() ? 'Se derrama' : 'Se recupera';
    dibujo.texto(c, castigo, 382, y + 9, PEQUENO);
  }

  function cuenta(c, { antes, ataque, ahora }, y) {
    const llenar = combate.hayQueLlenar();
    const termino = llenar ? ahora.n >= pelea.enemigo.max : !ahora.n;
    dibujo.fraccion(c, antes, 260, y, TEXTO);
    dibujo.texto(c, llenar ? '+' : '−', 284, y, TEXTO);
    dibujo.fraccion(c, ataque, 308, y, TEXTO);
    dibujo.texto(c, '=', 333, y, TEXTO);
    if (termino) dibujo.texto(c, llenar ? '1' : '0', 358, y, { ...TEXTO, tam: 20 });
    else dibujo.fraccion(c, ahora, 358, y, TEXTO);
  }

  dibujo.combate.operacion = function (c, operacion) {
    const { seCura, t } = operacion;
    const y = pelea.ficha.vidaComo ? 104 : 84;
    const [x, ancho] = seCura ? [186, 250] : [236, 150];
    c.globalAlpha = Math.min(1, t * 2.5); // se desvanece al final
    dibujo.caja(c, x, y - 26, ancho, 52, 10, '#fff4d9', color.linea, 2.2);
    (seCura ? sePaso : cuenta)(c, operacion, y);
    c.globalAlpha = 1;
  };
}
