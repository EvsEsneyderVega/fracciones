/* Cueva: desde afuera se ve negra; adentro solo alumbra el farol. */
{
  const { dibujo, exploracion, mundo } = JUEGO;

  /* Cueva: desde afuera se ve negra; adentro, solo alumbra el farol */
  dibujo.exploracion.oscuridad = function (c) {
    const { heroe } = mundo;
    const [a, b, x1, y1] = mundo.isla.oscuro.map((v) => v * exploracion.TAM);
    const ancho = x1 + exploracion.TAM - a;
    const alto = y1 + exploracion.TAM - b;
    const dentro = heroe.x > a && heroe.x < a + ancho && heroe.y > b && heroe.y < b + alto;
    if (!dentro) {
      c.fillStyle = 'rgba(24,20,46,.82)';
      return c.fillRect(
        a + exploracion.TAM,
        b + exploracion.TAM,
        ancho - exploracion.TAM * 2,
        alto - exploracion.TAM * 2,
      );
    }
    const r = (JUEGO.inventario.tiene('farol') ? 190 : 70) + Math.sin(JUEGO.tiempo * 6) * 3;
    const g = c.createRadialGradient(heroe.x, heroe.y - 14, r * 0.35, heroe.x, heroe.y - 14, r);
    g.addColorStop(0, 'rgba(255,210,120,.10)');
    g.addColorStop(0.6, 'rgba(24,20,46,.45)');
    g.addColorStop(1, 'rgba(24,20,46,.93)');
    c.fillStyle = g;
    c.fillRect(mundo.camara.x - 10, mundo.camara.y - 10, JUEGO.ANCHO + 20, JUEGO.ALTO + 20);
  };
}
