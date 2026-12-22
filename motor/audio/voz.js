/* Lectura en voz alta con la voz del dispositivo. */
{
  const { audio } = JUEGO;

  audio.callar = function () {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  };
  audio.decir = function (texto) {
    if (!('speechSynthesis' in window)) return;
    audio.callar();
    const v = new SpeechSynthesisUtterance(JUEGO.textoHablado(texto));
    v.lang = 'es-CO';
    v.rate = 0.95;
    const voces = speechSynthesis.getVoices();
    const voz =
      voces.find((x) => /es[-_](CO|MX|US|419)/i.test(x.lang)) ||
      voces.find((x) => /^es/i.test(x.lang));
    if (voz) v.voice = voz;
    speechSynthesis.speak(v);
  };
}
