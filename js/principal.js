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
    ajustar(); escena.entrar(datos || {});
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
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, JUEGO.ANCHO, JUEGO.ALTO);
    escena.dibujar(c);
    if (velo > 0) { velo = Math.max(0, velo - dt * 2.4); c.setTransform(2, 0, 0, 2, 0, 0); c.fillStyle = `rgba(43,33,64,${velo})`; c.fillRect(0, 0, JUEGO.ANCHO, JUEGO.ALTO); }
  };

  /* Acomoda todo según la pantalla. Hay tres formatos (ver css/movil.css):
     escritorio  el juego es un rectángulo de 16:9
     acostado    celular horizontal: usa toda la pantalla, con el dibujo en el centro
     vertical    celular parado: dibujo arriba, texto y botones abajo */
  function ajustar() {
    const W = innerWidth, H = innerHeight;
    const movil = JUEGO.entrada.tactil || Math.min(W, H) < 480;
    const formato = !movil ? 'escritorio' : H > W ? 'vertical' : 'acostado';
    let ancho = 640, alto = 360, letra, arriba = 0;
    JUEGO.vertical = formato === 'vertical';
    if (formato === 'vertical') {
      letra = JUEGO.limitar(Math.min(W / 26, H / 38), 11, 40); arriba = Math.round(letra * 3.8);
      // En la isla se acerca la cámara y se aprovecha el alto que dejan los botones
      if (escena?.vistaAlta) { ancho = 400; alto = Math.round(JUEGO.limitar((H - arriba - letra * 12.5) / W * 400, 260, 520)); }
    } else letra = movil ? JUEGO.limitar(Math.min(W / 56, H / 25), 10.5, 30) : JUEGO.limitar(Math.min(W, H * 16 / 9) / 62, 11, 30);

    // Acostado: la isla llena toda la pantalla, sin franjas a los lados
    const llena = formato === 'acostado' && escena?.vistaAlta;
    if (llena) { alto = 320; ancho = Math.min(1300, Math.round(320 * W / H)); }

    const dibujoW = formato === 'vertical' || llena ? W : Math.min(W, H * 16 / 9), dibujoH = dibujoW * alto / ancho;
    escenario.dataset.formato = formato;
    escenario.style.width = (movil ? W : dibujoW) + 'px'; escenario.style.height = (movil ? H : dibujoH) + 'px';
    escenario.style.fontSize = letra + 'px';
    escenario.style.setProperty('--arriba', arriba + 'px'); escenario.style.setProperty('--dibujo', dibujoH + 'px');
    lienzo.style.width = dibujoW + 'px'; lienzo.style.height = dibujoH + 'px';
    if (lienzo.width !== ancho * 2 || lienzo.height !== alto * 2) { lienzo.width = ancho * 2; lienzo.height = alto * 2; }
    JUEGO.ANCHO = ancho; JUEGO.ALTO = alto;
  }
  addEventListener('resize', ajustar);
  addEventListener('orientationchange', () => setTimeout(ajustar, 250));

  document.getElementById('boton-mochila').addEventListener('click', e => { e.target.blur(); if (!JUEGO.ui.hayCapa()) JUEGO.inventario.abrir(); });
  document.getElementById('boton-menu').addEventListener('click', e => { e.target.blur(); if (!JUEGO.ui.hayCapa()) JUEGO.menu.pausa(escena.huir); });

  JUEGO.ir('titulo');
  requestAnimationFrame(function ciclo(ahora) {
    const dt = Math.min(1 / 30, (ahora - antes) / 1000 || 0); antes = ahora;
    if (!JUEGO.detenido) JUEGO.cuadro(dt);     // JUEGO.detenido = true sirve para hacer pruebas
    requestAnimationFrame(ciclo);
  });
})();
