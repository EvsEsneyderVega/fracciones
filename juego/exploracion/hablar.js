/* Muestra la charla que corresponde al avance. */
{
  const { exploracion } = JUEGO;

  exploracion.hablar = function (id) {
    const d = JUEGO.datos.dialogos[id];
    const charla = d.charlas.find((c) => !c.despues || JUEGO.hecho(c.despues));
    JUEGO.ui.dialogo(d.nombre, charla.texto, () => {
      JUEGO.marcar('hablar:' + id);
      exploracion.refrescarObjetivo();
    });
  };
}
