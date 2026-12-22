/* Los enemigos dan vueltas en su lugar. Tocarlos empieza un combate. */
{
  const { exploracion, mundo } = JUEGO;

  const distancia = (e) => Math.hypot(e.x - mundo.heroe.x, e.y - mundo.heroe.y);

  function pasear(e) {
    const t = JUEGO.tiempo * 0.7 + e.cx;
    e.x = e.cx + Math.sin(t) * 18;
    e.y = e.cy + Math.sin(t * 1.7) * 7;
  }

  /* Devuelve true si empezó un combate */
  exploracion.moverEnemigos = function (dt) {
    for (const e of mundo.cosas) {
      if (e.tipo !== 'enemigo') continue;
      const cerca = distancia(e) < 24;
      pasear(e);
      if (mundo.dormidos[e.id] > 0) mundo.dormidos[e.id] -= dt;
      else if (cerca) {
        exploracion.guardarPosicion();
        JUEGO.ir('combate', { id: e.id, enemigo: e.enemigo, recompensa: e.recompensa });
        return true;
      }
    }
    return false;
  };

  /* Un rato sin atacar: después de huir, o si la partida empieza junto a un enemigo */
  exploracion.dormirEnemigo = function (id, segundos) {
    mundo.dormidos[id] = segundos;
  };
  exploracion.dormirCercanos = function () {
    for (const e of mundo.cosas)
      if (e.tipo === 'enemigo' && distancia(e) < 60)
        exploracion.dormirEnemigo(e.id, Math.max(mundo.dormidos[e.id] || 0, 2.5));
  };
}
