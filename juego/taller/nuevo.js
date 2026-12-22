/* Un ejercicio nuevo. */
{
  const { taller } = JUEGO;

  taller.nuevo = function (id) {
    // evita repetir el mismo ejercicio dos veces seguidas
    let r,
      clave,
      n = 0;
    do {
      r = JUEGO.generador.crear(JUEGO.datos.taller.juegos[id].tipo, taller.nivel(id));
      clave = JSON.stringify([
        r.objetivo,
        r.dejar,
        r.operacion,
        r.piezas,
        r.figura,
        r.figuras,
        r.pedidos,
        r.tarjetas,
        r.lunas,
        r.inicio,
        r.jarras,
        r.a,
        r.b,
        r.fracciones,
      ]);
    } while (clave === taller.anterior && ++n < 8);
    taller.anterior = clave;
    return r;
  };
}
