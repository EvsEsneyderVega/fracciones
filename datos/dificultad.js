/* DIFICULTAD: se elige en el menú de pausa.
   velocidad  multiplica la velocidad de todos los enemigos
   escudo     segundos que el enemigo queda protegido después de un golpe
   disparos   multiplica la espera entre proyectiles (0 = no disparan)
   rondas     máximo de rondas (los jefes siempre usan todas) */
JUEGO.datos.dificultad = {
  facil:   { nombre: 'Fácil',   velocidad: 0.85, escudo: 0,   disparos: 0,   rondas: 1 },
  normal:  { nombre: 'Normal',  velocidad: 1,    escudo: 0.8, disparos: 1,   rondas: 9 },
  dificil: { nombre: 'Difícil', velocidad: 1.25, escudo: 1.1, disparos: 0.7, rondas: 9 }
};
