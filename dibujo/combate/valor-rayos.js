/* Recuerda cuánto vale cada rayo cuando el enemigo no está partido en cuartos. */
{
  const { color, combate, dibujo } = JUEGO;

  dibujo.combate.valorRayos = function (c) {
    for (const boton of [1, 2]) {
      const x = 24 + (boton - 1) * 42;
      const y = 76;
      dibujo.elipse(c, x, y, 15, 15, boton === 1 ? '#ff8f5a' : '#4cc9d8', color.linea, 1.6);
      dibujo.fraccion(c, combate.valorRayo(boton), x, y, {
        tam: 11,
        color: color.linea,
        borde: null,
      });
    }
  };
}
