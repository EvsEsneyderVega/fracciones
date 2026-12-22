# La Joya Entera

Juego de fracciones para tercero de primaria. Abre `index.html` con doble clic: no hay que instalar nada ni tener internet.

## Controles

| Acción | Teclado |
|---|---|
| Moverse | Flechas o WASD |
| Hablar, abrir, usar | Espacio, Enter o E |
| Saltar (combate) | Espacio, flecha arriba o W |
| Rayo simple / rayo doble | Z / X (o J / K) |
| Mochila | I |
| Pausa y guardar | Esc |

En celular y tableta aparecen botones en la pantalla. Funciona en vertical y en horizontal. La cruceta se usa apoyando el dedo y deslizándolo, sin levantarlo.

## Cómo está organizado

```
index.html      la página
arranque/       la lista de archivos del juego y el que los carga
islas/          una carpeta por isla, con todo lo suyo
datos/          lo que comparten todas las islas
juego/          las reglas: explorar, combatir, resolver retos, inventar ejercicios...
dibujo/         lo que pinta en la pantalla
motor/          lo que serviría para cualquier otro juego: teclado, sonido, guardado, ventanas
estilos/        el aspecto de ventanas y botones, y cómo se acomoda en el celular
fuentes/        las letras
```

La regla es que cada archivo hace una sola cosa:

- **`islas/`** dice qué hay en cada isla. No tiene reglas del juego.
- **`juego/`** decide qué pasa. No pinta el mundo.
- **`dibujo/`** solo pinta. No cambia vidas, premios ni avance.
- **`motor/`** no sabe nada de fracciones ni de islas.

## Qué archivo cambiar

| Quiero cambiar... | Archivo |
|---|---|
| Algo de una isla: mapa, retos, diálogos, enemigos, llaves, colores, música | la carpeta `islas/isla1`, `isla2`... (se explica en `islas/LEEME.md`) |
| El dibujo de un enemigo, un fondo de combate o una puerta | `islas/isla.../dibujos/` |
| El taller: niveles, rondas y premio | `datos/taller.js` |
| El mapa de viaje: nombres y temas de las 8 islas | `datos/mapa.js` |
| Los niveles de dificultad | `datos/dificultad.js` |
| Con qué empieza una partida | `datos/inicio.js` |
| La historia del comienzo | `datos/intro.js`, y sus dibujos en `dibujo/cuadros/` |
| Los colores del mundo | `datos/colores.js` |
| Los colores de las ventanas y botones | `estilos/base/variables.css` |
| Cómo se acomoda en el celular | `estilos/movil/` |
| La velocidad, el salto y la recarga del héroe en combate | `juego/combate/fisica/medidas.js` |
| Cómo se mueve un tipo de enemigo | `juego/combate/conductas/` |
| Cómo funciona un tipo de reto | `juego/retos/tipos/` |
| Cómo se inventan los ejercicios del taller | `juego/generador/tipos/` |

Para entender una pantalla, empieza por su `escena.js` (por ejemplo `juego/combate/escena.js`): es corta y dice en qué orden pasan las cosas.

## Crear un archivo nuevo

1. Crea el archivo en la carpeta que le toca.
2. Agrégalo en `arranque/archivos.js`, sin `.js`. Si falta o está mal escrito, el juego lo avisa en la pantalla.

Todos los archivos tienen la misma forma. Arriba se piden las partes de `JUEGO` que se van a usar y después se agrega la nueva:

```js
/* Qué hace este archivo. */
{
  const { combate, pelea } = JUEGO;

  combate.miFuncion = function () { ... };
}
```

Las llaves `{ }` de afuera evitan que los nombres de un archivo choquen con los de otro.

- **Conducta de enemigo**: crea `juego/combate/conductas/nada.js` con `combate.conductas.nada = function (dt) { ... }` y úsala en una ficha con `conducta: 'nada'`.
- **Tipo de reto**: crea `juego/retos/tipos/sumar.js` con `retos.tipos.sumar = function (reto, responder) { ... }`. Devuelve lo que se ve y llama a `responder(true)` o `responder(false)`.

## Al publicar cambios

Sube el número de `VERSION` en `arranque/archivos.js`. Así los celulares no mezclan archivos viejos con nuevos.

## Guardado

- Hay 3 espacios. El juego guarda solo al vencer enemigos, abrir cofres, resolver altares y descansar en la fogata. También se puede guardar desde el menú.
- El avance queda en el navegador de ese computador. Para llevarlo a otro, usa "Guardar en archivo" en el menú y "Cargar archivo" en el título.

## Si algo no funciona después de editar

Abre el juego, presiona F12 y mira la pestaña "Consola": dice el archivo y la línea del error. Casi siempre es una coma o una comilla que falta.

## Licencias

Las fuentes Andika y Almendra son libres (SIL Open Font License). Sus licencias están en `fuentes/`.
