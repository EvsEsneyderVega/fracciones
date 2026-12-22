/* El barco del héroe: quieto junto a su isla o en camino a otra. */
{
  const { dibujo, viaje } = JUEGO;

  dibujo.viaje.barco = function (c, t, r) {
    const v = viaje.trayecto;
    const de = viaje.punto(v ? v.de : viaje.actual());
    const a = v ? viaje.punto(v.a) : de;
    const k = v ? Math.min(1, v.t) : 0;
    const e = k * k * (3 - 2 * k); // sale y llega despacio
    const lado = r * 0.72 * (1 - Math.sin(e * Math.PI) * 0.6);
    c.save();
    c.translate(de[0] + (a[0] - de[0]) * e + lado, de[1] + (a[1] - de[1]) * e + r * 0.62);
    c.scale(r / 46, r / 46);
    dibujo.cosas.barco(c, 0, 0, t);
    dibujo.persona(c, 14, -10, JUEGO.partida.heroe, 'der', 0, 0.9);
    c.restore();
  };
}
