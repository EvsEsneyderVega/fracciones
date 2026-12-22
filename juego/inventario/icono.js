/* El ícono de un objeto. Los dibujos están en dibujo/iconos y en islas/.../dibujos/iconos.js */
{
  const { color, dibujo, el, inventario } = JUEGO;

  const circulo = (col) => `<circle cx="24" cy="24" r="16" fill="${col}"/>`; // si no hay dibujo

  inventario.icono = function (id, tam = 48) {
    const objeto = JUEGO.datos.objetos[id];
    const dibujar = dibujo.iconos[objeto.icono] || circulo;
    const marco = el('span', { class: 'icono', 'aria-hidden': 'true' });
    marco.innerHTML = `<svg viewBox="0 0 48 48" width="${tam}" height="${tam}"
      stroke="${color.linea}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      ${dibujar(objeto.color)}</svg>`;
    return marco;
  };
}
