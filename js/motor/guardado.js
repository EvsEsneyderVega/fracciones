/* GUARDADO: 3 espacios en este navegador, más copia en un archivo.
   partida.islas guarda el avance de cada isla por separado:
     hechos  todo lo que ya pasó ahí: 'cofre:X', 'enemigo:1', 'altar:a'...
     pos     dónde quedó el héroe
   partida.hechos guarda lo que vale para todo el juego (los tutoriales). */
JUEGO.guardado = (() => {
  const ESPACIOS = 3, clave = n => 'joya-partida-' + n;

  function nueva(espacio, heroe) {
    const i = JUEGO.datos.inicio;
    return {
      version: 2, espacio, heroe, isla: i.isla, islas: {}, taller: {},
      vida: i.corazones, corazones: i.corazones,
      inventario: { ...i.inventario }, piezas: [], fragmentos: [],
      hechos: {}, segundos: 0, fecha: Date.now()
    };
  }

  /* Las partidas de la primera versión tenían un solo avance: se convierten sin perder nada */
  function actualizar(p) {
    if (p?.version !== 1 || typeof p.hechos !== 'object' || !p.hechos) return p;
    const generales = {}, deIsla = {};
    for (const k in p.hechos) (k.startsWith('tutorial:') ? generales : deIsla)[k] = p.hechos[k];
    const { pos, ...resto } = p;
    return { ...resto, version: 2, hechos: generales, islas: { [p.isla]: { hechos: deIsla, pos: pos || null } }, taller: {} };
  }

  function valida(p) {
    return !!p && p.version === 2 && typeof p.islas === 'object' && !!p.islas && typeof p.taller === 'object' && !!p.taller && !!JUEGO.datos.islas[p.isla] && !!JUEGO.datos.textos.heroes[p.heroe] &&
      typeof p.hechos === 'object' && !!p.hechos && typeof p.inventario === 'object' && !!p.inventario &&
      Array.isArray(p.piezas) && Array.isArray(p.fragmentos) &&
      p.vida > 0 && p.corazones > 0 && Number.isFinite(p.segundos);
  }

  function leer(n) {
    try { const p = actualizar(JSON.parse(localStorage.getItem(clave(n)))); return valida(p) ? p : null; } catch { return null; }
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
        try { p = actualizar(JSON.parse(await archivo.text())); } catch { /* se avisa abajo */ }
        if (!valida(p)) { JUEGO.ui.aviso('Ese archivo no es una partida de este juego.'); return; }
        p.espacio = n; JUEGO.partida = p; guardar(false); alTerminar();
      }
    }).click();
  }

  /* Ayudas para consultar y marcar lo que ya pasó */
  JUEGO.dificultad = () => JUEGO.partida.dificultad in JUEGO.datos.dificultad ? JUEGO.partida.dificultad : JUEGO.datos.inicio.dificultad;
  JUEGO.avance = (isla = JUEGO.partida.isla) => (JUEGO.partida.islas[isla] ??= { hechos: {}, pos: null });
  const donde = id => id.startsWith('tutorial:') ? JUEGO.partida.hechos : JUEGO.avance().hechos;
  JUEGO.hecho = id => !!donde(id)[id];
  JUEGO.marcar = id => { donde(id)[id] = true; guardar(false); };
  /* Una isla está completa cuando se abrió su cofre final */
  JUEGO.islaCompleta = id => {
    const cofre = Object.entries(JUEGO.datos.islas[id].entidades).find(([, e]) => e.final);
    return !!cofre && !!JUEGO.partida.islas[id]?.hechos['cofre:' + cofre[0]];
  };

  return { ESPACIOS, nueva, leer, guardar, borrar, exportar, importar };
})();
