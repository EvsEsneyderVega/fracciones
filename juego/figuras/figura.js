/* FIGURAS: círculos, barras y cuadros partidos, en SVG.
   partes puede ser un número (iguales) o una lista de tamaños (desiguales).
   pintadas puede ser cuántas, o una lista con cuáles. columnas parte un cuadro en cuadrícula. */
JUEGO.figura = function ({ forma, partes, pintadas = 0, columnas }, alTocar) {
  const NS = 'http://www.w3.org/2000/svg';
  const nodo = (t, a) => {
    const e = document.createElementNS(NS, t);
    for (const k in a) e.setAttribute(k, a[k]);
    return e;
  };
  const pesos = Array.isArray(partes) ? partes : Array(partes).fill(1);
  const total = pesos.reduce((a, b) => a + b, 0);
  const ancha = forma === 'barra';
  const svg = nodo('svg', {
    viewBox: ancha ? '-4 -4 248 68' : '-4 -4 128 128',
    class: 'figura ' + forma,
    'aria-hidden': alTocar ? 'false' : 'true',
  });
  // Un cuadro de 4 partes iguales se ve mejor como cuadrícula
  const cuadricula =
    forma === 'cuadro' && (columnas || pesos.length === 4) && pesos.every((p) => p === pesos[0]);
  const cols = columnas || 2,
    filas = Math.ceil(pesos.length / cols),
    estaPintada = (i) => (Array.isArray(pintadas) ? pintadas.includes(i) : i < pintadas);
  let acum = 0;
  pesos.forEach((p, i) => {
    const a = acum / total,
      b = (acum + p) / total;
    acum += p;
    let parte;
    if (forma === 'circulo') {
      const punto = (t) => {
        const g = t * 2 * Math.PI - Math.PI / 2;
        return (60 + 60 * Math.cos(g)).toFixed(2) + ' ' + (60 + 60 * Math.sin(g)).toFixed(2);
      };
      parte =
        pesos.length === 1
          ? nodo('circle', { cx: 60, cy: 60, r: 60 })
          : nodo('path', {
              d: `M60 60 L${punto(a)} A60 60 0 ${b - a > 0.5 ? 1 : 0} 1 ${punto(b)} Z`,
            });
    } else if (cuadricula)
      parte = nodo('rect', {
        x: ((i % cols) * 120) / cols,
        y: (Math.floor(i / cols) * 120) / filas,
        width: 120 / cols,
        height: 120 / filas,
      });
    else {
      const w = ancha ? 240 : 120;
      parte = nodo('rect', { x: a * w, y: 0, width: (b - a) * w, height: ancha ? 60 : 120 });
    }
    if (estaPintada(i)) parte.classList.add('pintada');
    if (alTocar) {
      parte.setAttribute('tabindex', '0');
      parte.setAttribute('role', 'button');
      parte.setAttribute('aria-label', 'Parte ' + (i + 1));
      const f = () => {
        parte.classList.toggle('pintada');
        alTocar(svg.querySelectorAll('.pintada').length);
      };
      parte.addEventListener('click', f);
      parte.addEventListener('keydown', (e) => {
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          if (!e.repeat) f();
        }
      });
    }
    svg.append(parte);
  });
  return svg;
};
