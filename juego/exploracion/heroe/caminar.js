/* El héroe camina con las flechas o la cruceta. */
{
  const { entrada, exploracion, mundo } = JUEGO;

  const { TAM, VELOCIDAD } = exploracion;

  const sobreHielo = ({ x, y }) =>
    mundo.suelo[Math.floor((y - 4) / TAM)]?.[Math.floor(x / TAM)] === 'h';

  function direccion(dx, dy) {
    if (dx) return dx > 0 ? 'der' : 'izq';
    return dy > 0 ? 'abajo' : 'arriba';
  }

  function cambiarVelocidad(heroe, vx, vy, dt) {
    if (!sobreHielo(heroe)) {
      heroe.vx = vx;
      heroe.vy = vy;
      return;
    }
    const k = Math.min(1, dt * 2.1); // en el hielo cuesta arrancar y frenar
    heroe.vx += (vx * 1.25 - heroe.vx) * k;
    heroe.vy += (vy * 1.25 - heroe.vy) * k;
  }

  /* Cada lado se prueba aparte: así el héroe se desliza junto a las paredes */
  function avanzar(heroe, dt) {
    if (exploracion.libre(heroe.x + heroe.vx * dt, heroe.y)) heroe.x += heroe.vx * dt;
    else heroe.vx = 0;
    if (exploracion.libre(heroe.x, heroe.y + heroe.vy * dt)) heroe.y += heroe.vy * dt;
    else heroe.vy = 0;
  }

  exploracion.caminar = function (dt) {
    const { heroe } = mundo;
    const dx = entrada.pulsada('der') - entrada.pulsada('izq');
    const dy = entrada.pulsada('abajo') - entrada.pulsada('arriba');
    const largo = Math.hypot(dx, dy) || 1;

    cambiarVelocidad(heroe, (dx / largo) * VELOCIDAD, (dy / largo) * VELOCIDAD, dt);
    avanzar(heroe, dt);

    if (dx || dy) {
      heroe.dir = direccion(dx, dy);
      heroe.andar += dt;
    } else heroe.andar = 0;
  };
}
