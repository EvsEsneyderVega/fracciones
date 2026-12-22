/* Efectos de sonido. */
{
  const { audio } = JUEGO;

  // [frecuencia, retraso, duración, onda, volumen, frecuencia final]
  audio.EFECTOS = {
    paso: [[520, 0, 0.05, 'triangle', 0.08]],
    boton: [[620, 0, 0.07, 'triangle', 0.15]],
    salto: [[260, 0, 0.16, 'square', 0.06, 520]],
    disparo1: [[900, 0, 0.13, 'square', 0.06, 420]],
    disparo2: [
      [520, 0, 0.22, 'sawtooth', 0.08, 190],
      [1040, 0, 0.16, 'square', 0.04, 380],
    ],
    golpe: [[220, 0, 0.14, 'square', 0.1, 90]],
    dolor: [[180, 0, 0.25, 'sawtooth', 0.1, 70]],
    pasarse: [
      [300, 0, 0.14, 'triangle', 0.16],
      [240, 0.14, 0.24, 'triangle', 0.16],
    ],
    error: [
      [250, 0, 0.14, 'triangle', 0.16],
      [210, 0.13, 0.2, 'triangle', 0.16],
    ],
    bien: [
      [523, 0, 0.12, 'triangle', 0.16],
      [659, 0.1, 0.12, 'triangle', 0.16],
      [784, 0.2, 0.24, 'triangle', 0.16],
    ],
    encajar: [
      [700, 0, 0.06, 'square', 0.06],
      [1050, 0.05, 0.1, 'triangle', 0.12],
    ],
    premio: [
      [523, 0, 0.14, 'triangle', 0.16],
      [659, 0.12, 0.14, 'triangle', 0.16],
      [784, 0.24, 0.14, 'triangle', 0.16],
      [1047, 0.36, 0.5, 'triangle', 0.18],
    ],
    romper: [
      [140, 0, 0.3, 'sawtooth', 0.14, 45],
      [1800, 0, 0.1, 'square', 0.05, 300],
      [2400, 0.06, 0.35, 'triangle', 0.07, 700],
    ],
  };
  audio.sonar = function (nombre) {
    if (!audio.ajustes.efectos || !audio.contexto) return;
    (audio.EFECTOS[nombre] || []).forEach(([f, r, d, t, v, h]) =>
      audio.nota(f, audio.contexto.currentTime + r, d, t, v, audio.contexto.destination, h),
    );
  };
}
