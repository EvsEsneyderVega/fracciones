/* Hace que un elemento se pueda arrastrar con el dedo o el ratón.
   alSoltar(x, y, caja)  al soltarlo después de arrastrar
   alTocar()             al tocarlo sin arrastrar, o con Enter y Espacio
   activo()              si devuelve false, no se mueve */
JUEGO.arrastrar = function (n, { alSoltar, alTocar, activo = () => true }) {
  let desde = null,
    arrastro = false;
  n.addEventListener('pointerdown', (e) => {
    arrastro = false;
    if (!activo()) return;
    desde = [e.clientX, e.clientY];
    n.setPointerCapture(e.pointerId);
  });
  n.addEventListener('pointermove', (e) => {
    if (!desde) return;
    const dx = e.clientX - desde[0],
      dy = e.clientY - desde[1];
    if (Math.hypot(dx, dy) > 7) arrastro = true;
    if (arrastro) {
      n.classList.add('volando');
      n.style.transform = `translate(${dx}px,${dy}px)`;
    }
  });
  const soltar = (e) => {
    if (!desde) return;
    desde = null;
    const caja = n.getBoundingClientRect();
    n.classList.remove('volando');
    n.style.transform = '';
    if (arrastro && e.type === 'pointerup') alSoltar(e.clientX, e.clientY, caja);
  };
  n.addEventListener('pointerup', soltar);
  n.addEventListener('pointercancel', soltar);
  n.addEventListener('click', (e) => {
    if (arrastro && e.detail) {
      arrastro = false;
      return;
    }
    if (activo()) alTocar();
  });
  if (n.tagName !== 'BUTTON')
    n.addEventListener('keydown', (e) => {
      if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat && activo()) {
        e.preventDefault();
        alTocar();
      }
    });
};
JUEGO.estaDentro = (x, y, nodo, margen = 24) => {
  const b = nodo.getBoundingClientRect();
  return x > b.left - margen && x < b.right + margen && y > b.top - margen && y < b.bottom + margen;
};
