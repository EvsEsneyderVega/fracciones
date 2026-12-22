/* Escribe una operación: operacionHTML(['1/4', '+', '2/4', '=', '?']) */
JUEGO.operacionHTML = (partes) =>
  partes.map((p) => (/^\d+\/\d+$/.test(p) ? JUEGO.fraccionHTML(p) : ` ${p} `));
