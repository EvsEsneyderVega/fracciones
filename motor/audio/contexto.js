/* Enciende el sonido con el primer toque o la primera tecla. */
{
  const { audio } = JUEGO;

  audio.despertar = function () {
    if (!audio.contexto) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      audio.contexto = new C();
      audio.volumenMusica = audio.contexto.createGain();
      audio.volumenMusica.gain.value = 0.16;
      audio.volumenMusica.connect(audio.contexto.destination);
    }
    if (audio.contexto.state === 'suspended') audio.contexto.resume();
  };

  // Los navegadores solo permiten sonido después de un clic o una tecla
  ['pointerdown', 'keydown'].forEach((t) => addEventListener(t, audio.despertar));
}
