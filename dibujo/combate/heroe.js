/* El héroe en combate. Parpadea un momento después de recibir un golpe. */
{
  const { color, dibujo, pelea } = JUEGO;

  dibujo.combate.heroe = function (c, t) {
    const { heroe } = pelea;
    const apagado = heroe.inmune > 0 && pelea.estado === 'pelea' && Math.sin(t * 40) > 0.2;
    if (!apagado) {
      const dir = heroe.mira > 0 ? 'der' : 'izq';
      const paso = heroe.enSuelo ? heroe.andar : 0.14;
      dibujo.persona(c, heroe.x, heroe.y, JUEGO.partida.heroe, dir, paso, 1.45);
    }
    if (heroe.dispara > 0)
      dibujo.elipse(c, heroe.x + heroe.mira * 17, heroe.y - 22, 7, 7, '#fff4d9', color.linea, 1.4);
  };
}
