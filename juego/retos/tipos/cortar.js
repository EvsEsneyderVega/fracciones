/* Mover las sierras hasta cortar en partes iguales. */
{
  const { boton, el, retos } = JUEGO;

  retos.tipos.cortar = function (r, responder) {
    const N = r.partes;
    const INICIO = { 2: [28], 3: [18, 72], 4: [14, 40, 86] };
    const cortes = (
      INICIO[N] || Array.from({ length: N - 1 }, (_, i) => ((i + 1) * 60) / N)
    ).slice();
    const MARGEN = 3.5;
    const tronco = el('div', { class: 'tronco' });
    const trozos = cortes.concat(0).map(() => el('span', { class: 'trozo' }));
    const poner = (i, v) => {
      cortes[i] = JUEGO.limitar(v, (cortes[i - 1] ?? 0) + 5, (cortes[i + 1] ?? 100) - 5);
      dibujar();
    };
    const sierras = cortes.map((_, i) => {
      const s = el('button', { class: 'sierra', type: 'button', 'aria-label': 'Corte ' + (i + 1) });
      s.addEventListener('pointerdown', (e) => s.setPointerCapture(e.pointerId));
      s.addEventListener('pointermove', (e) => {
        if (!s.hasPointerCapture(e.pointerId)) return;
        const b = tronco.getBoundingClientRect();
        poner(i, ((e.clientX - b.left) / b.width) * 100);
      });
      s.addEventListener('keydown', (e) => {
        const d = { ArrowLeft: -1, ArrowRight: 1 }[e.code];
        if (d) {
          e.preventDefault();
          poner(i, cortes[i] + d);
        }
      });
      return s;
    });
    const medidas = () => [...cortes, 100].map((v, i) => v - (cortes[i - 1] ?? 0));
    function dibujar() {
      medidas().forEach((m, i) => {
        trozos[i].style.width = m + '%';
        trozos[i].className = 'trozo';
      });
      sierras.forEach((s, i) => {
        s.style.left = cortes[i] + '%';
      });
    }
    tronco.append(...trozos, ...sierras);
    dibujar();
    return el(
      'div',
      {},
      tronco,
      el(
        'div',
        { class: 'fila centro' },
        boton('Cortar', () => {
          const m = medidas();
          const bien = m.every((x) => Math.abs(x - 100 / N) <= MARGEN);
          if (bien) {
            cortes.forEach((_, i) => {
              cortes[i] = (100 * (i + 1)) / N;
            });
            dibujar();
            trozos.forEach((t) => t.classList.add('justo'));
          } else {
            trozos[m.indexOf(Math.max(...m))].classList.add('grande');
            trozos[m.indexOf(Math.min(...m))].classList.add('chico');
          }
          responder(bien);
        }),
      ),
    );
  };
}
