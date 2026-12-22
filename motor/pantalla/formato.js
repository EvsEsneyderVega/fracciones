/* Decide cómo se acomoda el juego. Hay tres formatos (ver estilos/movil):
     escritorio  el juego es un rectángulo de 16:9
     acostado    celular horizontal: usa toda la pantalla, con el dibujo en el centro
     vertical    celular parado: usa toda la pantalla, con más cielo y más suelo

   Cada función recibe el tamaño de la ventana y devuelve:
     ancho, alto   tamaño del dibujo
     letra         tamaño de la letra, en píxeles
     dibujoW       cuánto mide el dibujo en la pantalla */
{
  const { pantalla, limitar } = JUEGO;

  const ancho16a9 = (W, H) => Math.min(W, (H * 16) / 9);

  pantalla.esMovil = (W, H) => JUEGO.entrada.tactil || Math.min(W, H) < 480;

  pantalla.elegirFormato = function (W, H) {
    if (!pantalla.esMovil(W, H)) return 'escritorio';
    return H > W ? 'vertical' : 'acostado';
  };

  pantalla.medidas = {
    escritorio(W, H) {
      const dibujoW = ancho16a9(W, H);
      return { ancho: 640, alto: 360, letra: limitar(dibujoW / 62, 11, 30), dibujoW };
    },

    // El dibujo llena toda la pantalla y los controles flotan encima
    vertical(W, H) {
      const letra = limitar(Math.min(W / 26, H / 38), 11, 40);
      return { ancho: 400, alto: Math.round((400 * H) / W), letra, dibujoW: W };
    },

    // La isla (vistaAlta) llena toda la pantalla, sin franjas a los lados
    acostado(W, H, vistaAlta) {
      const letra = limitar(Math.min(W / 56, H / 25), 10.5, 30);
      if (!vistaAlta) return { ancho: 640, alto: 360, letra, dibujoW: ancho16a9(W, H) };
      return { ancho: Math.min(1300, Math.round((320 * W) / H)), alto: 320, letra, dibujoW: W };
    },
  };
}
