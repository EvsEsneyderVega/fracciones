/* AUDIO: efectos, música y lectura en voz alta. Todo se genera con código. */
JUEGO.audio = (() => {
  let ctx = null, volMusica = null, reloj = null, actual = null;
  const ajustes = Object.assign({ musica: true, efectos: true, voz: false }, JSON.parse(leerAjustes() || '{}'));
  function leerAjustes() { try { return localStorage.getItem('joya-ajustes'); } catch { return null; } }

  function despertar() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      ctx = new C();
      volMusica = ctx.createGain(); volMusica.gain.value = 0.16; volMusica.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
  }
  // Los navegadores solo permiten sonido después de un clic o una tecla
  ['pointerdown', 'keydown'].forEach(t => addEventListener(t, despertar));

  function nota(frec, cuando, dura, tipo, volumen, destino, hasta) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo; o.frequency.setValueAtTime(frec, cuando);
    if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, cuando + dura);
    g.gain.setValueAtTime(0.0001, cuando);
    g.gain.linearRampToValueAtTime(volumen, cuando + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, cuando + dura);
    o.connect(g).connect(destino); o.start(cuando); o.stop(cuando + dura + 0.02);
  }

  // [frecuencia, retraso, duración, onda, volumen, frecuencia final]
  const EFECTOS = {
    paso:     [[520, 0, .05, 'triangle', .08]],
    boton:    [[620, 0, .07, 'triangle', .15]],
    salto:    [[260, 0, .16, 'square', .06, 520]],
    disparo1: [[900, 0, .13, 'square', .06, 420]],
    disparo2: [[520, 0, .22, 'sawtooth', .08, 190], [1040, 0, .16, 'square', .04, 380]],
    golpe:    [[220, 0, .14, 'square', .1, 90]],
    dolor:    [[180, 0, .25, 'sawtooth', .1, 70]],
    pasarse:  [[300, 0, .14, 'triangle', .16], [240, .14, .24, 'triangle', .16]],
    error:    [[250, 0, .14, 'triangle', .16], [210, .13, .2, 'triangle', .16]],
    bien:     [[523, 0, .12, 'triangle', .16], [659, .1, .12, 'triangle', .16], [784, .2, .24, 'triangle', .16]],
    encajar:  [[700, 0, .06, 'square', .06], [1050, .05, .1, 'triangle', .12]],
    premio:   [[523, 0, .14, 'triangle', .16], [659, .12, .14, 'triangle', .16], [784, .24, .14, 'triangle', .16], [1047, .36, .5, 'triangle', .18]],
    romper:   [[140, 0, .3, 'sawtooth', .14, 45], [1800, 0, .1, 'square', .05, 300], [2400, .06, .35, 'triangle', .07, 700]]
  };

  function sonar(nombre) {
    if (!ajustes.efectos || !ctx) return;
    (EFECTOS[nombre] || []).forEach(([f, r, d, t, v, h]) => nota(f, ctx.currentTime + r, d, t, v, ctx.destination, h));
  }

  function musica(nombre) {
    if (actual === nombre && reloj) return;
    actual = nombre; clearInterval(reloj); reloj = null;
    const m = JUEGO.datos.musica[nombre];
    if (!m || !ajustes.musica) return;
    const mel = m.melodia.split(/\s+/), bajo = m.bajo.split(/\s+/), paso = 30 / m.pulso;
    let i = 0, siguiente = 0;
    reloj = setInterval(() => {
      if (!ctx || ctx.state !== 'running' || document.hidden) return;
      if (siguiente < ctx.currentTime) siguiente = ctx.currentTime + 0.05;
      while (siguiente < ctx.currentTime + 0.25) {
        const a = mel[i % mel.length], b = bajo[i % bajo.length], f = n => m.base * 2 ** (Number(n) / 12);
        if (a !== '.') nota(f(a), siguiente, paso * 1.8, 'triangle', .5, volMusica);
        if (b !== '.') nota(f(b) * 2, siguiente, paso * 1.6, 'sine', .5, volMusica);
        siguiente += paso; i++;
      }
    }, 80);
  }

  function callar() { if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  function decir(texto) {
    if (!('speechSynthesis' in window)) return;
    callar();
    const v = new SpeechSynthesisUtterance(JUEGO.textoHablado(texto));
    v.lang = 'es-CO'; v.rate = 0.95;
    const voces = speechSynthesis.getVoices();
    const voz = voces.find(x => /es[-_](CO|MX|US|419)/i.test(x.lang)) || voces.find(x => /^es/i.test(x.lang));
    if (voz) v.voice = voz;
    speechSynthesis.speak(v);
  }

  function ajustar(clave, valor) {
    ajustes[clave] = valor;
    try { localStorage.setItem('joya-ajustes', JSON.stringify(ajustes)); } catch { /* sin almacenamiento */ }
    if (clave === 'musica') { const n = actual; actual = null; clearInterval(reloj); reloj = null; musica(n); }
    if (clave === 'voz' && !valor) callar();
  }
  return { sonar, musica, decir, callar, ajustar, ajustes };
})();
