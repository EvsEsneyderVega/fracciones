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

## Qué archivo cambiar

Los archivos de `datos/` se pueden editar sin saber programar mucho. Cada uno explica arriba cómo se usa.

| Quiero cambiar... | Archivo |
|---|---|
| El mapa, y dónde va cada enemigo, altar y cofre | `datos/isla1.js` |
| Las preguntas de los altares | `datos/retos_tercero.js` |
| El taller de práctica: niveles, rondas y premio | `datos/taller.js` |
| El mapa de viaje: nombres y temas de las 8 islas | `datos/mapa.js` |
| Las piezas de las llaves | `datos/llaves.js` |
| La vida y la velocidad de los enemigos | `datos/enemigos.js` |
| Lo que dicen los personajes | `datos/textos.js` |
| La historia del comienzo | `datos/intro.js` |
| Los objetos de la mochila y los corazones iniciales | `datos/objetos.js` |
| La música | `datos/musica.js` |
| Los colores del mundo | comienzo de `js/motor/dibujo.js` |
| Los personajes y enemigos dibujados | `js/motor/dibujo_personajes.js` |
| Los colores y botones de las ventanas | `css/base.css` y `css/pantallas.css` |
| Cómo se acomoda en el celular | `css/movil.css` |

`js/motor/` es la parte común que servirá para todos los juegos. `js/escenas/` tiene cada pantalla: título, intro, isla, combate, retos, rompecabezas, taller, cerradura, mapa y final.

## Agregar un reto

1. En `datos/retos_tercero.js`, copia un reto, cámbiale el nombre y edita la pregunta.
2. En `datos/isla1.js`, agrega ese nombre a la lista `retos` de un altar.

## Rompecabezas de sumas y restas

Son cuatro tipos de reto y se agregan igual que los demás:

- `armar`: juntar piezas hasta llegar a una fracción (suma).
- `quitar`: sacar piezas hasta que quede una fracción (resta).
- `completar`: poner las fichas que faltan en una suma o una resta.
- `mosaico`: encajar figuras hasta formar 1 entero.

Hay un ejemplo de cada uno al final de `datos/retos_tercero.js`. En el taller de la aldea los ejercicios se inventan solos.

## Agregar otra isla

1. Copia `datos/isla1.js` como `datos/isla2.js` y cambia `isla1` por `isla2` en la primera línea de código.
2. Agrega `<script src="datos/isla2.js"></script>` en `index.html`, debajo de la isla 1.
3. En el cofre final cambia `fragmento: 1` por `fragmento: 2`.

La isla aparece sola en el mapa y se abre al conseguir el fragmento de la anterior. Cada isla guarda su propio avance, así que puedes repetir las letras del mapa. Las piezas de llave no: usa llaves nuevas en `datos/llaves.js`. Si quieres que el hechicero diga algo distinto al final, agrega `dialogoFinal: ['...']` a la isla.

## Guardado

- Hay 3 espacios. El juego guarda solo al vencer enemigos, abrir cofres, resolver altares y descansar en la fogata. También se puede guardar desde el menú.
- El avance queda en el navegador de ese computador. Para llevarlo a otro, usa "Guardar en archivo" en el menú y "Cargar archivo" en el título.

## Si algo no funciona después de editar

Abre el juego, presiona F12 y mira la pestaña "Consola": dice el archivo y la línea del error. Casi siempre es una coma o una comilla que falta.

## Licencias

Las fuentes Andika y Almendra son libres (SIL Open Font License). Sus licencias están en `fuentes/`.
