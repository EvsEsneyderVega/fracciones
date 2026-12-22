/* Avanzan los disparos del enemigo. Cada uno puede tener:
     tipo     onda (va por el piso), bola, piedra, luna, lluvia...
     peso     cuánto cae (620 si no se dice)
     frena    cambia la velocidad de lado: así las lunas van y vuelven
     falta    segundos que espera antes de caer: la lluvia avisa con su sombra */
{
  const { color, combate, pelea } = JUEGO;

  combate.fueraDeEscena = ({ x }) => x < -20 || x > 660;

  function caer(q, dt) {
    q.vy += (q.peso ?? 620) * dt;
    q.y += q.vy * dt;
    if (q.y <= combate.SUELO - 6) return;
    q.fuera = true;
    combate.explotar(q.x, combate.SUELO - 8, color.roca2, 7);
  }

  function mover(q, dt) {
    if (q.frena) q.vx += q.frena * dt;
    q.x += q.vx * dt;
    if (q.tipo !== 'onda') caer(q, dt);
    if (combate.fueraDeEscena(q)) q.fuera = true;
  }

  const tocaAlHeroe = (q) =>
    combate.tocan(q.x, q.y - (q.tipo === 'onda' ? 9 : 0), q.r * 0.75, pelea.heroe, 18, 42);

  combate.moverAtaques = function (dt) {
    for (const q of pelea.ataques) {
      if (q.falta > 0) {
        q.falta -= dt;
        continue;
      }
      mover(q, dt);
      if (q.fuera || !tocaAlHeroe(q)) continue;
      q.fuera = true;
      combate.recibir(q.x);
    }
    pelea.ataques = pelea.ataques.filter((q) => !q.fuera);
  };
}
