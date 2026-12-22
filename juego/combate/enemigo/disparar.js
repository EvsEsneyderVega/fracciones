/* El enemigo lanza un proyectil, en arco o recto. */
{
  const { combate, limitar, pelea } = JUEGO;

  /* Proyectiles de los enemigos. Medio segundo antes se ve una bolita que crece. */
  combate.dispararEnemigo = function (dt) {
    const { enemigo, ficha } = pelea;
    if (
      !ficha.dispara ||
      ['pica', 'corre', 'avisa', 'cansado', 'descansa', 'desvanece', 'asoma'].includes(enemigo.fase)
    )
      return;
    if ((enemigo.tiro -= dt) > 0) return;
    enemigo.tiro = ficha.dispara;
    JUEGO.audio.sonar('salto');
    const dx = pelea.heroe.x - enemigo.x;
    const y = enemigo.y - 30 * ficha.tamano;
    if (ficha.tiro === 'recto') {
      const dy = pelea.heroe.y - 22 - y;
      const k = (210 * ficha.velocidad) / (Math.hypot(dx, dy) || 1);
      pelea.ataques.push({ tipo: 'bola', x: enemigo.x, y, vx: dx * k, vy: dy * k, r: 9, peso: 0 });
    } else
      pelea.ataques.push({
        tipo: 'bola',
        x: enemigo.x,
        y,
        vx: limitar(dx, -300, 300),
        vy: -270,
        r: 9,
        peso: 620,
      });
  };
}
