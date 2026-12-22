/* Escribe arriba el primer objetivo que falta. */
{
  const { exploracion, mundo } = JUEGO;

  exploracion.refrescarObjetivo = function () {
    const falta = mundo.isla.objetivos.find((o) => !JUEGO.hecho(o.hecho));
    JUEGO.pantalla.objetivo.textContent = falta
      ? falta.texto
      : 'Isla completada. Puedes seguir explorando.';
  };
}
