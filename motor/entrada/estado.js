/* Qué acciones están presionadas.
   pulsada("izq")    se mantiene presionada
   tocada("accion")  se acaba de presionar (se consume al leerla) */
{
  const { entrada } = JUEGO;

  entrada.activas = new Set();
  entrada.nuevas = new Set();
  entrada.bajar = (a) => {
    if (!entrada.activas.has(a)) entrada.nuevas.add(a);
    entrada.activas.add(a);
  };
  entrada.limpiar = () => {
    entrada.activas.clear();
    entrada.nuevas.clear();
  };
  entrada.pulsada = (a) => entrada.activas.has(a);
  entrada.tocada = (a) => entrada.nuevas.delete(a);
  entrada.finDeCuadro = () => entrada.nuevas.clear();
  entrada.tactil = matchMedia('(pointer: coarse)').matches;
}
