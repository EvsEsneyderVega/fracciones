/* Toca una canción sin parar. */
{
  const { audio } = JUEGO;

  audio.musica = function (nombre) {
    if (audio.cancion === nombre && audio.reloj) return;
    audio.cancion = nombre;
    clearInterval(audio.reloj);
    audio.reloj = null;
    const m = JUEGO.datos.musica[nombre];
    if (!m || !audio.ajustes.musica) return;
    const mel = m.melodia.split(/\s+/);
    const bajo = m.bajo.split(/\s+/);
    const paso = 30 / m.pulso;
    let i = 0;
    let siguiente = 0;
    audio.reloj = setInterval(() => {
      if (!audio.contexto || audio.contexto.state !== 'running' || document.hidden) return;
      if (siguiente < audio.contexto.currentTime) siguiente = audio.contexto.currentTime + 0.05;
      while (siguiente < audio.contexto.currentTime + 0.25) {
        const a = mel[i % mel.length];
        const b = bajo[i % bajo.length];
        const f = (n) => m.base * 2 ** (Number(n) / 12);
        if (a !== '.')
          audio.nota(f(a), siguiente, paso * 1.8, 'triangle', 0.5, audio.volumenMusica);
        if (b !== '.')
          audio.nota(f(b) * 2, siguiente, paso * 1.6, 'sine', 0.5, audio.volumenMusica);
        siguiente += paso;
        i++;
      }
    }, 80);
  };
}
