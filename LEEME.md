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

`js/motor/` es la parte común que servirá para todos los juegos. `js/escenas/` tiene cada pantalla: título, intro, isla, combate, retos, cerradura y final.

## Agregar un reto

1. En `datos/retos_tercero.js`, copia un reto, cámbiale el nombre y edita la pregunta.
2. En `datos/isla1.js`, agrega ese nombre a la lista `retos` de un altar.

## Agregar otra isla

1. Copia `datos/isla1.js` como `datos/isla2.js` y cambia `isla1` por `isla2` en la primera línea de código.
2. Agrega `<script src="datos/isla2.js"></script>` en `index.html`, debajo de la isla 1.
3. Para probarla, cambia `isla: 'isla1'` por `'isla2'` en `datos/objetos.js` y empieza una partida nueva.

Falta programar el viaje en barco entre islas. Al hacerlo, los avances (`hechos`) deberán guardarse por isla, porque hoy dos islas con las mismas letras compartirían avance.

## Guardado

- Hay 3 espacios. El juego guarda solo al vencer enemigos, abrir cofres, resolver altares y descansar en la fogata. También se puede guardar desde el menú.
- El avance queda en el navegador de ese computador. Para llevarlo a otro, usa "Guardar en archivo" en el menú y "Cargar archivo" en el título.

## Si algo no funciona después de editar

Abre el juego, presiona F12 y mira la pestaña "Consola": dice el archivo y la línea del error. Casi siempre es una coma o una comilla que falta.

## Licencias

Las fuentes Andika y Almendra son libres (SIL Open Font License). Sus licencias están en `fuentes/`.
