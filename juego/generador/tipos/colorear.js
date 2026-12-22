/* Inventa un ejercicio de "colorear". Siempre tiene solución. */
{
  const { azar, generador } = JUEGO;

  generador.tipos.colorear = function (nivel, conf) {
    const f = generador.figuraAzar(nivel, conf);
    const d = f.partes;
    const k = Math.min(nivel, d - 1);
    const colores = azar.revolver(['rojo', 'azul', 'amarillo', 'verde']).slice(0, k);
    const cuantos = generador.partir(azar.entero(k, Math.max(k, d - 1)), k);
    const pedidos = colores.map((color, i) => ({ color, fraccion: `${cuantos[i]}/${d}` }));
    const partes = pedidos.map((p) => `{${p.fraccion}} de ${p.color}`);
    return {
      forma: f.forma,
      partes: d,
      columnas: f.columnas,
      pedidos,
      pregunta: `Pinta ${partes.length > 1 ? partes.slice(0, -1).join(', ') + ' y ' + partes.at(-1) : partes[0]}.`,
    };
  };
}
