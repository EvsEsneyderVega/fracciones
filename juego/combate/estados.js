/* Qué pasa en cada momento del combate. Cada función es un estado de la pelea. */
{
  const { combate, pelea } = JUEGO;

  const seAcaboElReloj = () => pelea.reloj <= 0;

  function empezarSiguienteRonda() {
    pelea.rayos = [];
    combate.empezarRonda(pelea.ronda + 1);
    pelea.estado = 'pelea';
    pelea.enemigo.fase = 'camina';
    pelea.enemigo.espera = 1;
  }

  function frase() {
    if (combate.hayQueComparar()) return '¡Comparaste muy bien!';
    return combate.hayQueLlenar() ? '¡Lo completaste: ya es 1!' : '¡Lo dejaste justo en 0!';
  }

  combate.terminarDerrota = function () {
    if (seAcaboElReloj()) JUEGO.ir('isla', { enemigo: pelea.origen.id, resultado: 'perdio' });
  };

  combate.terminarVictoria = function () {
    if (!seAcaboElReloj()) return;
    const premio = JUEGO.inventario.dar(pelea.origen.recompensa);
    JUEGO.marcar('enemigo:' + pelea.origen.id);
    pelea.estado = 'fin';
    JUEGO.ui.dialogo(frase(), [premio], () => JUEGO.ir('isla'));
  };

  /* Pasa de "inicio" o "cambio" a "pelea" cuando se acaba el tiempo */
  combate.avanzarEstado = function () {
    if (!seAcaboElReloj()) return;
    if (pelea.estado === 'inicio') pelea.estado = 'pelea';
    if (pelea.estado === 'cambio') empezarSiguienteRonda();
  };

  combate.pelear = function (dt) {
    combate.atenderDisparos();
    combate.actuarEnemigo(dt);
    const caja = combate.cajaEnemigo();
    combate.moverRayos(dt, caja);
    combate.revisarChoque(caja);
    combate.moverAtaques(dt);
  };
}
