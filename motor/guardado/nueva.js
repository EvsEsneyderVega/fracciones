/* Una partida nueva.
   partida.islas  avance de cada isla: { hechos, pos }
   partida.hechos lo que vale para todo el juego (los tutoriales) */
{
  const { guardado } = JUEGO;

  guardado.nueva = function (espacio, heroe) {
    const i = JUEGO.datos.inicio;
    return {
      version: 2,
      espacio,
      heroe,
      isla: i.isla,
      islas: {},
      taller: {},
      vida: i.corazones,
      corazones: i.corazones,
      inventario: { ...i.inventario },
      piezas: [],
      fragmentos: [],
      hechos: {},
      segundos: 0,
      fecha: Date.now(),
    };
  };
}
