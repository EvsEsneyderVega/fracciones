/* Aplica el formato a la página. Se llama al cambiar de escena, de tamaño o al girar el celular. */
{
  const { pantalla } = JUEGO;

  pantalla.ajustar = function () {
    const W = innerWidth;
    const H = innerHeight;
    const formato = pantalla.elegirFormato(W, H);
    const { ancho, alto, letra, dibujoW } = pantalla.medidas[formato](
      W,
      H,
      JUEGO.escena?.vistaAlta,
    );
    const dibujoH = (dibujoW * alto) / ancho;
    const movil = formato !== 'escritorio';
    const { escenario, lienzo } = pantalla;

    JUEGO.vertical = formato === 'vertical';
    JUEGO.ANCHO = ancho;
    JUEGO.ALTO = alto;

    escenario.dataset.formato = formato;
    escenario.style.width = (movil ? W : dibujoW) + 'px';
    escenario.style.height = (movil ? H : dibujoH) + 'px';
    escenario.style.fontSize = letra + 'px';
    lienzo.style.width = dibujoW + 'px';
    lienzo.style.height = dibujoH + 'px';

    // El lienzo tiene el doble de puntos para que se vea nítido. Cambiarlo lo borra: solo si hace falta.
    if (lienzo.width !== ancho * 2 || lienzo.height !== alto * 2) {
      lienzo.width = ancho * 2;
      lienzo.height = alto * 2;
    }
  };

  addEventListener('resize', pantalla.ajustar);
  addEventListener('orientationchange', () => setTimeout(pantalla.ajustar, 250));
}
