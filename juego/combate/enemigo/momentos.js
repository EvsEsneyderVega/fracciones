/* Momentos especiales del enemigo: mareado, invisible o inofensivo. */
{
  const { combate, pelea } = JUEGO;

  combate.mareado = () => ['cansado', 'descansa'].includes(pelea.enemigo.fase);
  combate.invisible = () => pelea.enemigo.fase === 'desvanece' || pelea.enemigo.fase === 'asoma';
  combate.inofensivo = () => combate.mareado() || combate.invisible() || pelea.enemigo.despega > 0; // mientras descansa o vuelve a subir, tocarlo no hace daño
}
