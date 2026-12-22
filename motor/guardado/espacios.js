/* Los tres espacios de guardado del navegador. */
{
  const { guardado } = JUEGO;

  guardado.ESPACIOS = 3;
  guardado.clave = (n) => 'joya-partida-' + n;
  guardado.leer = function (n) {
    try {
      const p = guardado.actualizar(JSON.parse(localStorage.getItem(guardado.clave(n))));
      return guardado.valida(p) ? p : null;
    } catch {
      return null;
    }
  };

  /* Devuelve true si se pudo guardar */
  guardado.guardar = function (avisar) {
    const p = JUEGO.partida;
    if (!p) return false;
    p.fecha = Date.now();
    try {
      localStorage.setItem(guardado.clave(p.espacio), JSON.stringify(p));
      if (avisar) JUEGO.ui.aviso('Avance guardado');
      return true;
    } catch {
      JUEGO.ui.aviso('Este navegador no deja guardar. Usa «Guardar en archivo».');
      return false;
    }
  };
  guardado.borrar = function (n) {
    try {
      localStorage.removeItem(guardado.clave(n));
    } catch {
      /* nada que borrar */
    }
  };
}
