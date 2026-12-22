/* Crea elementos HTML:
   JUEGO.el('button', { class: 'boton', onclick: f }, 'Texto', otroElemento) */
JUEGO.el = function (etiqueta, atributos, ...hijos) {
  const e = document.createElement(etiqueta);
  for (const [k, v] of Object.entries(atributos || {})) {
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...hijos.flat().filter((h) => h != null && h !== false));
  return e;
};

/* Botones: JUEGO.boton('Seguir', f). El suave es el de fondo blanco. */
JUEGO.boton = (texto, alTocar, atributos) =>
  JUEGO.el('button', { class: 'boton', type: 'button', onclick: alTocar, ...atributos }, texto);
JUEGO.botonSuave = (texto, alTocar, atributos) =>
  JUEGO.boton(texto, alTocar, { class: 'boton suave', ...atributos });
