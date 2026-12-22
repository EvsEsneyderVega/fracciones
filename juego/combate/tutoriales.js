/* Explicaciones que salen una sola vez. Se muestra la primera que haga falta. */
{
  const { combate, pelea } = JUEGO;

  const TUTORIALES = [
    {
      id: 'combate',
      titulo: '¡A combatir!',
      texto: 'tutorialCombate',
      teclado: 'Muévete con las flechas, salta con Espacio y dispara con Z.',
      cuando: () => true,
    },
    {
      id: 'comparar',
      titulo: 'Duelo de comparación',
      texto: 'tutorialComparar',
      cuando: () => combate.hayQueComparar(),
    },
    {
      id: 'llenar',
      titulo: 'Le faltan partes',
      texto: 'tutorialLlenar',
      cuando: () => combate.hayQueLlenar(),
    },
    {
      id: 'cristal',
      titulo: 'Cristal de partes',
      texto: 'tutorialCristal',
      cuando: () => pelea.partes !== 4 && !combate.hayQueComparar(),
    },
    {
      id: 'lectura',
      titulo: 'Sin números',
      texto: 'tutorialLectura',
      cuando: () => pelea.ficha.vidaComo,
    },
    {
      id: 'doble',
      titulo: 'Rayo doble',
      texto: 'tutorialDoble',
      teclado: 'Z dispara el simple y X dispara el doble.',
      cuando: () => JUEGO.inventario.tiene('rayoDoble'),
    },
  ];

  combate.explicar = function () {
    const t = TUTORIALES.find((t) => t.cuando() && !JUEGO.hecho('tutorial:' + t.id));
    if (!t) return;
    JUEGO.marcar('tutorial:' + t.id);
    const lineas = JUEGO.datos.textos[t.texto];
    const conTeclas = t.teclado && !JUEGO.entrada.tactil;
    JUEGO.ui.dialogo(t.titulo, conTeclas ? [...lineas, t.teclado] : lineas);
  };
}
