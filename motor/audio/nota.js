/* Una nota. */
{
  const { audio } = JUEGO;

  audio.nota = function (frec, cuando, dura, tipo, volumen, destino, hasta) {
    const o = audio.contexto.createOscillator();
    const g = audio.contexto.createGain();
    o.type = tipo;
    o.frequency.setValueAtTime(frec, cuando);
    if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, cuando + dura);
    g.gain.setValueAtTime(0.0001, cuando);
    g.gain.linearRampToValueAtTime(volumen, cuando + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, cuando + dura);
    o.connect(g).connect(destino);
    o.start(cuando);
    o.stop(cuando + dura + 0.02);
  };
}
