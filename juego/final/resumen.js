/* Resumen de la isla completada. */
{
  const { boton, botonSuave, el, final } = JUEGO;

  final.resumen = function () {
    const p = JUEGO.partida;
    const isla = JUEGO.datos.islas[p.isla];
    const faltan = JUEGO.datos.joya.fragmentos.length - p.fragmentos.length;
    final.cerrar = JUEGO.ui.ventana(
      '¡Isla completada!',
      el(
        'div',
        { class: 'resumen' },
        JUEGO.inventario.lienzoJoya(120),
        el(
          'div',
          {},
          el('p', {}, el('strong', {}, isla.nombre)),
          el('p', {}, ...JUEGO.textoHTML(JUEGO.inventario.cuentaJoya() + '.')),
          el('p', {}, `Tiempo de juego: ${Math.max(1, Math.round(p.segundos / 60))} min`),
          el('p', {}, faltan === 1 ? 'Falta 1 fragmento.' : `Faltan ${faltan} fragmentos.`),
          el(
            'div',
            { class: 'fila' },
            boton('Seguir explorando', () => JUEGO.ir('isla')),
            botonSuave('Ver el mapa', () => JUEGO.ir('mapa')),
          ),
        ),
      ),
      { clase: 'media', cerrable: false },
    );
  };
}
