/* Preferencias de sonido, guardadas en el navegador. */
{
  const { audio } = JUEGO;

  audio.leerAjustes = function () {
    try {
      return localStorage.getItem('joya-ajustes');
    } catch {
      return null;
    }
  };
  audio.ajustes = Object.assign(
    { musica: true, efectos: true, voz: false },
    JSON.parse(audio.leerAjustes() || '{}'),
  );
  audio.ajustar = function (clave, valor) {
    audio.ajustes[clave] = valor;
    try {
      localStorage.setItem('joya-ajustes', JSON.stringify(audio.ajustes));
    } catch {
      /* sin almacenamiento */
    }
    if (clave === 'musica') {
      const n = audio.cancion;
      audio.cancion = null;
      clearInterval(audio.reloj);
      audio.reloj = null;
      audio.musica(n);
    }
    if (clave === 'voz' && !valor) audio.callar();
  };
}
