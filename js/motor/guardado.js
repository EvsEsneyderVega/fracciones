/* GUARDADO: 3 espacios en este navegador, más copia en un archivo.
   "hechos" guarda todo lo que ya pasó: 'cofre:X', 'enemigo:1', 'altar:a'... */
JUEGO.guardado = (() => {
  const ESPACIOS = 3, clave = n => 'joya-partida-' + n;

  function nueva(espacio, heroe) {
    const i = JUEGO.datos.inicio;
    return {
      version: 1, espacio, heroe, isla: i.isla, pos: null,
      vida: i.corazones, corazones: i.corazones,
      inventario: { ...i.inventario }, piezas: [], fragmentos: [],
      hechos: {}, segundos: 0, fecha: Date.now()
    };
  }

  function valida(p) {
    return !!p && p.version === 1 && !!JUEGO.datos.islas[p.isla] && !!JUEGO.datos.textos.heroes[p.heroe] &&
      typeof p.hechos === 'object' && !!p.hechos && typeof p.inventario === 'object' && !!p.inventario &&
      Array.isArray(p.piezas) && Array.isArray(p.fragmentos) &&
      p.vida > 0 && p.corazones > 0 && Number.isFinite(p.segundos);
  }

  function leer(n) {
    try { const p = JSON.parse(localStorage.getItem(clave(n))); return valida(p) ? p : null; } catch { return null; }
  }

  /* Devuelve true si se pudo guardar */
  function guardar(avisar) {
    const p = JUEGO.partida;
    if (!p) return false;
    p.fecha = Date.now();
    try {
      localStorage.setItem(clave(p.espacio), JSON.stringify(p));
      if (avisar) JUEGO.ui.aviso('Avance guardado');
      return true;
    } catch {
      JUEGO.ui.aviso('Este navegador no deja guardar. Usa «Guardar en archivo».');
      return false;
    }
  }

  function borrar(n) { try { localStorage.removeItem(clave(n)); } catch { /* nada que borrar */ } }

  function exportar() {
    const p = JUEGO.partida;
    const url = URL.createObjectURL(new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' }));
    JUEGO.el('a', { href: url, download: `joya-entera-${p.heroe}.json` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importar(n, alTerminar) {
    JUEGO.el('input', {
      type: 'file', accept: '.json,application/json',
      onchange: async e => {
        const archivo = e.target.files[0];
        if (!archivo) return;
        let p = null;
        try { p = JSON.parse(await archivo.text()); } catch { /* se avisa abajo */ }
        if (!valida(p)) { JUEGO.ui.aviso('Ese archivo no es una partida de este juego.'); return; }
        p.espacio = n; JUEGO.partida = p; guardar(false); alTerminar();
      }
    }).click();
  }

  /* Ayudas para consultar y marcar lo que ya pasó */
  JUEGO.hecho = id => !!JUEGO.partida.hechos[id];
  JUEGO.marcar = id => { JUEGO.partida.hechos[id] = true; guardar(false); };

  return { ESPACIOS, nueva, leer, guardar, borrar, exportar, importar };
})();
