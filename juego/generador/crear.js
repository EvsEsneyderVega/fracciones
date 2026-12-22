/* Inventa un ejercicio. tipo: el nombre de un archivo de la carpeta "tipos". nivel: 1, 2 o 3 */
{
  const { generador } = JUEGO;

  generador.crear = (tipo, nivel) => ({
    tipo,
    ...generador.tipos[tipo](nivel, JUEGO.datos.taller.niveles[nivel - 1]),
  });
}
