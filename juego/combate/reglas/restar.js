/* Regla de vaciar y de llenar: el rayo quita (o agrega) su fracción.
   Si se pasa, el enemigo recupera una parte. */
{
  const { combate, pelea } = JUEGO;

  /* La vida como se ve en la barra. Al llenar, se cuenta lo que ya tiene. */
  function vidaVisible({ max, vida }) {
    return { n: combate.hayQueLlenar() ? max - vida : vida, d: pelea.partes };
  }

  combate.restar = function (rayo) {
    const { enemigo, partes } = pelea;
    const valor = combate.valorRayo(rayo.boton); // se calcula al llegar: el enemigo pudo cambiar de partes
    const ataque = { n: (valor.n * partes) / valor.d, d: partes };

    enemigo.golpe = 0.22;
    enemigo.escudo = pelea.dificultad.escudo;
    combate.explotar(rayo.x, rayo.y, rayo.col, 7);

    if (ataque.n > enemigo.vida) {
      pelea.operacion = { t: 3, antes: { n: enemigo.vida, d: partes }, ataque, seCura: true };
      enemigo.vida = Math.min(enemigo.max, enemigo.vida + 1);
      JUEGO.audio.sonar('pasarse');
      return;
    }
    const antes = vidaVisible(enemigo);
    enemigo.vida -= ataque.n;
    JUEGO.audio.sonar('golpe');
    pelea.operacion = { t: 2.6, antes, ataque, ahora: vidaVisible(enemigo) };
  };
}
