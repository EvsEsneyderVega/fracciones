/* PRINCIPAL: el ciclo del juego y el cambio de escenas.
   Una escena es un objeto con: entrar(datos), actualizar(dt), dibujar(c), salir()  */
(() => {
  const escenario = document.getElementById('escenario'), lienzo = document.getElementById('lienzo');
  const c = lienzo.getContext('2d'), hud = document.getElementById('hud'), tactil = document.getElementById('tactil');
  let escena = null, tiempo = 0, velo = 0, antes = 0;

  JUEGO.ir = function (nombre, datos) {
    escena?.salir?.();
    escena = JUEGO.escenas[nombre];
    velo = 1; JUEGO.entrada.limpiar();
    escenario.dataset.escena = nombre;
    hud.hidden = !escena.hud;
    tactil.hidden = !(escena.hud && JUEGO.entrada.tactil);
    escena.entrar(datos || {});
  };

  /* Avanza y dibuja un cuadro. dt en segundos. */
  JUEGO.cuadro = function (dt) {
    tiempo += dt; JUEGO.tiempo = tiempo;
    if (!JUEGO.ui.hayCapa()) {
      if (escena.hud) {
        JUEGO.partida.segundos += dt;
        if (JUEGO.entrada.tocada('menu')) JUEGO.menu.pausa(escena.huir);
        else if (JUEGO.entrada.tocada('mochila') && !escena.huir) JUEGO.inventario.abrir();
      }
      if (!JUEGO.ui.hayCapa()) escena.actualizar?.(dt);
    }
    JUEGO.entrada.finDeCuadro();
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 640, 360);
    escena.dibujar(c);
    if (velo > 0) { velo = Math.max(0, velo - dt * 2.4); c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = `rgba(43,33,64,${velo})`; c.fillRect(0, 0, 640, 360); }
  };

  function ajustar() {
    const w = Math.min(innerWidth, innerHeight * 16 / 9);
    escenario.style.width = w + 'px'; escenario.style.height = w * 9 / 16 + 'px';
    escenario.style.fontSize = JUEGO.limitar(w / 62, 11, 30) + 'px';
  }
  addEventListener('resize', ajustar); ajustar();

  document.getElementById('boton-mochila').addEventListener('click', e => { e.target.blur(); if (!JUEGO.ui.hayCapa()) JUEGO.inventario.abrir(); });
  document.getElementById('boton-menu').addEventListener('click', e => { e.target.blur(); if (!JUEGO.ui.hayCapa()) JUEGO.menu.pausa(escena.huir); });

  JUEGO.ir('titulo');
  requestAnimationFrame(function ciclo(ahora) {
    const dt = Math.min(1 / 30, (ahora - antes) / 1000 || 0); antes = ahora;
    if (!JUEGO.detenido) JUEGO.cuadro(dt);     // JUEGO.detenido = true sirve para hacer pruebas
    requestAnimationFrame(ciclo);
  });
})();
