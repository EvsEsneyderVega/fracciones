/* Azar que siempre da lo mismo para una misma casilla: así las flores no saltan de lugar. */
{
  const { dibujo } = JUEGO;

  dibujo.TAU = Math.PI * 2;
  dibujo.azar = (x, y, s = 0) => {
    const v = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
    return v - Math.floor(v);
  };
}
