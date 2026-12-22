/* Lee las letras del mapa de la isla y prepara el terreno y las cosas. */
{
  const { exploracion, mundo } = JUEGO;

  const { TAM, TERRENO } = exploracion;
  const NO_BLOQUEAN = ['enemigo', 'recoger', 'resorte'];

  /* ¿Esta letra de terreno impide caminar? */
  function bloquea(letra) {
    if (letra === 'B') return !JUEGO.hecho('puente');
    if (letra === 'R') return !JUEGO.hecho('rocas');
    return '~TP#C'.includes(letra);
  }

  /* La casa ocupa 3 casillas de ancho y 2 de alto */
  function ponerCasa(x, y) {
    for (const fila of [mundo.solido[y], mundo.solido[y + 1]])
      if (fila) for (let i = 0; i < 3; i++) fila[x + i] = true;
    mundo.cosas.push({ tipo: 'H', x: x * TAM, y: y * TAM + 62, arriba: y * TAM });
  }

  function ponerTerreno(letra, x, y) {
    mundo.suelo[y][x] = letra;
    if (bloquea(letra)) mundo.solido[y][x] = true;
    if ('TPCR'.includes(letra)) mundo.cosas.push({ tipo: letra, x: x * TAM + 16, y: y * TAM + 30 });
    if (letra === 'H') ponerCasa(x, y);
  }

  function ponerEntidad(letra, x, y) {
    const e = mundo.isla.entidades[letra];
    if (!e) {
      const lugar = `fila ${y + 1}, columna ${x + 1}`;
      console.warn(`La letra "${letra}" del mapa (${lugar}) no está en "entidades".`);
      mundo.suelo[y][x] = '.';
      return;
    }
    mundo.suelo[y][x] = e.piso === 'auto' ? mundo.suelo[y][x - 1] || '.' : e.piso;

    const id = e.tipo === 'recoger' ? `recoger:${letra}${x},${y}` : letra;
    const cosa = { ...e, id, x: x * TAM + 16, y: y * TAM + 28 };
    if (e.tipo === 'inicio') {
      mundo.isla.inicio = { x: cosa.x, y: cosa.y };
      return;
    }
    if (e.tipo === 'enemigo' && JUEGO.hecho('enemigo:' + id)) return;
    if (e.tipo === 'recoger' && JUEGO.hecho(id)) return;

    const abierta = e.tipo === 'mural' && JUEGO.hecho('mural:' + id);
    if (!NO_BLOQUEAN.includes(e.tipo)) mundo.solido[y][x] = !abierta;
    cosa.cx = cosa.x; // el centro, para los que se mueven
    cosa.cy = cosa.y;
    mundo.cosas.push(cosa);
  }

  exploracion.cargarMapa = function () {
    const isla = (mundo.isla = JUEGO.datos.islas[JUEGO.partida.isla]);
    mundo.alto = isla.mapa.length;
    mundo.ancho = Math.max(...isla.mapa.map((fila) => fila.length));
    mundo.suelo = isla.mapa.map(() => Array(mundo.ancho).fill('~'));
    mundo.solido = isla.mapa.map(() => Array(mundo.ancho).fill(false));
    mundo.cosas = [];

    for (let y = 0; y < mundo.alto; y++)
      for (let x = 0; x < mundo.ancho; x++) {
        const letra = isla.mapa[y][x] || '~';
        if (TERRENO.includes(letra)) ponerTerreno(letra, x, y);
        else ponerEntidad(letra, x, y);
      }
  };
}
