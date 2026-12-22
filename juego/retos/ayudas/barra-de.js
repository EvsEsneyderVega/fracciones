/* Barra pintada que representa una fracción. */
{
  const { frac, retos } = JUEGO;

  retos.barraDe = (f) => {
    const q = frac.leer(f);
    return JUEGO.figura({ forma: 'barra', partes: q.d, pintadas: q.n });
  };
}
