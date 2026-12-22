/* Una figura con partes pintadas al azar. */
{
  const { azar, generador } = JUEGO;

  /* Figura con partes pintadas al azar. Siempre queda al menos una pintada y una sin pintar. */
  generador.figuraAzar = function (nivel, conf) {
    const d = azar.uno(conf.partes);
    const columnas = { 4: 2, 6: 3, 8: 4, 9: 3, 10: 5, 12: 4 }[d];
    const forma = azar.uno(columnas ? ['circulo', 'barra', 'cuadro'] : ['circulo', 'barra']);
    const n = azar.entero(1, d - 1);
    const orden = Array.from({ length: d }, (_, i) => i);
    return {
      forma,
      partes: d,
      columnas: forma === 'cuadro' ? columnas : undefined,
      pintadas: (nivel === 1 ? orden : azar.revolver(orden)).slice(0, n).sort((a, b) => a - b),
    };
  };
}
