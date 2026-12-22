/* Elegir qué practicar. */
{
  const { el, taller } = JUEGO;

  taller.abrir = function (lista = JUEGO.datos.taller.juegosIniciales) {
    taller.juegos = lista;
    const cerrar = JUEGO.ui.ventana(
      JUEGO.datos.taller.nombre,
      el(
        'div',
        { class: 'taller' },
        el('p', {}, '¿Qué quieres practicar?'),
        el(
          'div',
          { class: 'taller-juegos' },
          taller.juegos
            .map((id) => [id, JUEGO.datos.taller.juegos[id]])
            .map(([id, j]) =>
              el(
                'button',
                {
                  type: 'button',
                  class: 'taller-juego',
                  onclick: () => {
                    cerrar();
                    taller.jugar(id);
                  },
                },
                el('strong', {}, j.nombre),
                el('span', {}, j.texto),
                el(
                  'small',
                  {},
                  `Nivel ${taller.nivel(id)} de ${JUEGO.datos.taller.niveles.length}. Resueltos: ${taller.resueltos(id)}`,
                ),
              ),
            ),
        ),
      ),
      { clase: 'media' },
    );
  };
}
