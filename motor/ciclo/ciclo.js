/* Repite JUEGO.cuadro sin parar, al ritmo de la pantalla. */
JUEGO.empezarCiclo = function () {
  let antes = 0;
  requestAnimationFrame(function ciclo(ahora) {
    const dt = Math.min(1 / 30, (ahora - antes) / 1000 || 0);
    antes = ahora;
    if (!JUEGO.detenido) JUEGO.cuadro(dt);
    requestAnimationFrame(ciclo);
  });
};
