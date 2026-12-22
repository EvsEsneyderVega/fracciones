/* Guardar la partida en un archivo y cargarla. */
{
  const { guardado } = JUEGO;

  guardado.exportar = function () {
    const p = JUEGO.partida;
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' }),
    );
    JUEGO.el('a', { href: url, download: `joya-entera-${p.heroe}.json` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  guardado.importar = function (n, alTerminar) {
    JUEGO.el('input', {
      type: 'file',
      accept: '.json,application/json',
      onchange: async (e) => {
        const archivo = e.target.files[0];
        if (!archivo) return;
        let p = null;
        try {
          p = guardado.actualizar(JSON.parse(await archivo.text()));
        } catch {
          /* se avisa abajo */
        }
        if (!guardado.valida(p)) {
          JUEGO.ui.aviso('Ese archivo no es una partida de este juego.');
          return;
        }
        p.espacio = n;
        JUEGO.partida = p;
        guardado.guardar(false);
        alTerminar();
      },
    }).click();
  };
}
