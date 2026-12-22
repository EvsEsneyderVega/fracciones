/* Prepara un combate nuevo. */
{
  const { combate, pelea } = JUEGO;

  /* La ficha del enemigo, cambiada según la dificultad. Los jefes siempre usan todas sus rondas. */
  function fichaConDificultad(nombre, dificultad) {
    const base = JUEGO.datos.enemigos[nombre];
    return {
      ...base,
      velocidad: base.velocidad * dificultad.velocidad,
      dispara: (base.dispara || 0) * dificultad.disparos,
      vida: base.jefe ? base.vida : base.vida.slice(0, dificultad.rondas),
    };
  }

  const nuevoHeroe = () => ({
    x: 110,
    y: combate.SUELO,
    vx: 0,
    vy: 0,
    mira: 1,
    enSuelo: true,
    andar: 0,
    chispas: combate.maxChispas(),
    recarga: 0,
    espera: 0,
    inmune: 0,
    empuje: 0,
    dispara: 0,
    sinChispas: 0,
  });

  const nuevoEnemigo = (ficha) => ({
    x: 500,
    y: combate.SUELO,
    vx: 0,
    vy: 0,
    enSuelo: true,
    espera: 1,
    golpe: 0,
    escudo: 0,
    tiro: ficha.dispara,
    ...(ficha.conducta === 'vuela' && { y: combate.SUELO - 105, vuela: true }),
  });

  combate.preparar = function (origen) {
    const dificultad = JUEGO.datos.dificultad[JUEGO.dificultad()];
    const ficha = fichaConDificultad(origen.enemigo, dificultad);
    Object.assign(pelea, {
      origen,
      dificultad,
      ficha,
      heroe: nuevoHeroe(),
      enemigo: nuevoEnemigo(ficha),
      plataformas: ficha.plataformas.map(([x, alto, w]) => ({ x, y: combate.SUELO - alto, w })),
      rayos: [],
      ataques: [],
      particulas: [],
      operacion: null,
      sacudida: 0,
      camara: null,
      estado: 'inicio',
      reloj: 1.1,
    });
    combate.empezarRonda(0);
  };
}
