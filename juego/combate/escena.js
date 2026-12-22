/* COMBATE lateral: avanzar, retroceder, saltar y disparar fracciones.
   Este archivo solo dice el orden de las cosas; cada paso está en su propio archivo. */
{
  const { combate, dibujo, pelea } = JUEGO;

  JUEGO.escenas.combate = {
    hud: true,

    entrar(origen) {
      JUEGO.audio.musica('combate');
      combate.preparar(origen);
      JUEGO.pantalla.botonDoble.hidden = !JUEGO.inventario.tiene('rayoDoble');
      combate.explicar();
    },

    huir() {
      JUEGO.ir('isla', { enemigo: pelea.origen.id, resultado: 'huyo' });
    },

    actualizar(dt) {
      combate.descontarRelojes(dt);
      combate.moverParticulas(dt);
      if (pelea.estado === 'derrota') return combate.terminarDerrota();
      combate.controlarHeroe(dt);
      if (pelea.estado === 'victoria') return combate.terminarVictoria();
      combate.avanzarEstado();
      if (pelea.estado === 'pelea') combate.pelear(dt);
      else if (!pelea.enemigo.vuela) combate.moverCuerpo(pelea.enemigo, dt);
    },

    dibujar(c) {
      c.save();
      dibujo.combate.camara(c);
      dibujo.combate.arena(c, JUEGO.tiempo);
      c.restore();
      dibujo.combate.marcador(c);
    },

    /* Para pruebas: mira el estado sin cambiarlo */
    espiar: () => ({
      h: pelea.heroe,
      e: pelea.enemigo,
      partes: pelea.partes,
      ataques: pelea.ataques,
      balas: pelea.rayos,
      estado: pelea.estado,
      ronda: pelea.ronda,
    }),
  };
}
