/* Inventa un ejercicio de "escribir". Siempre tiene solución. */
{
  const { generador } = JUEGO;

  generador.tipos.escribir = function (nivel, conf) {
    const blancas = nivel > 1 && Math.random() < 0.35;
    const figura = generador.figuraAzar(nivel, conf);
    return {
      figura,
      contar: blancas ? 'blancas' : 'pintadas',
      pregunta: blancas ? '¿Qué fracción quedó SIN pintar?' : 'Escribe la fracción pintada.',
    };
  };
}
