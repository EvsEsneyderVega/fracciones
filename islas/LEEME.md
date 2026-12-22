# Cómo se hace una isla

Cada isla es una carpeta con estos archivos:

| Archivo | Qué tiene |
|---|---|
| `isla.js` | nombre, bienvenida, lo que dice Quebranto al final y si hay una zona oscura |
| `mapa.js` | el mapa, hecho con letras |
| `entidades.js` | qué es cada letra del mapa: personajes, enemigos, altares, cofres |
| `objetivos.js` | los objetivos que se muestran arriba, en orden |
| `colores.js` | los colores que cambian en esta isla |
| `personajes.js` | el aspecto de los personajes |
| `dialogos.js` | lo que dicen los personajes y letreros |
| `textos.js` | textos sueltos, como los tutoriales de la isla |
| `retos.js` | los retos de los altares y puertas |
| `enemigos.js` | las fichas de los enemigos |
| `llaves.js` | las llaves rotas |
| `objetos.js` | los objetos que se consiguen aquí |
| `musica.js` | la canción |
| `puertas.js` | los textos de sus puertas especiales (la isla 1 no tiene) |
| `dibujos/` | sus enemigos, fondos de combate, puertas e íconos |

## Agregar una isla

1. Copia la carpeta `isla4` y llámala `isla5`.
2. Cambia `isla4` por `isla5` en `isla.js`, `mapa.js`, `entidades.js`, `objetivos.js`, `colores.js` y `musica.js`.
3. Los nombres de retos, diálogos, enemigos, llaves, piezas, objetos y dibujos no se pueden repetir entre islas: ponles nombres nuevos.
4. En el cofre final (`entidades.js`) cambia `fragmento: 4` por `fragmento: 5`.
5. En `arranque/archivos.js`, copia el bloque `isla4` de `ISLAS`, llámalo `isla5` y deja solo los dibujos que tenga.

La isla aparece sola en el mapa de viaje y se abre al conseguir el fragmento de la anterior. Cada isla guarda su propio avance, así que puedes repetir las letras del mapa.

## Mapa

Cambia una letra y cambia el mundo. Estas letras son terreno:

| Letra | Terreno | Letra | Terreno |
|---|---|---|---|
| `~` | agua | `T` | árbol |
| `,` | arena | `P` | palmera |
| `.` | pasto | `#` | muro de piedra |
| `-` | camino | `C` | columna |
| `f` | flores | `H` | casa (ocupa 3 de ancho y 2 de alto) |
| `u` | charco de pintura | `R` | roca que se rompe con el martillo |
| `h` | hielo | `B` | puente roto (lo arregla un altar con `arregla: 'puente'`) |
| `p` | piso de templo | | |

Cualquier otra letra se explica en `entidades.js`.

## Entidades

`piso` es el terreno que se ve debajo. `'auto'` copia el de la casilla de la izquierda.

- `personaje` y `letrero`: `dialogo` es un nombre de `dialogos.js`; `aspecto`, uno de `personajes.js`.
- `enemigo`: `enemigo` es un nombre de `enemigos.js`.
- `altar`: `retos` es una lista de nombres de `retos.js`.
- `cofre`: `llave` es un nombre de `llaves.js`. El último cofre lleva `final: true`.
- `mural`: puerta que se abre con retos. `requiere` es el objeto que hace falta y `aspecto`, el nombre de la puerta.
- `resorte`: hongo saltarín. `hacia` es la letra del otro hongo.
- `taller`: `juegos` es la lista de juegos de `datos/taller.js`.
- También están `inicio`, `barco`, `fogata` y `recoger`.

`recompensa` puede ser `{ pieza: 'oro1' }`, `{ objeto: 'pesa', cantidad: 1 }`, `{ corazon: 1 }`, `{ chispa: 1 }` o `{ fragmento: 4 }`.

## Diálogos

Escribe las fracciones entre llaves: `{1/2}` se dibuja como fracción y la voz la lee como "un medio".

Cada personaje tiene una lista de charlas. El juego usa la **primera** cuyo `despues` ya se cumplió; por eso van de la última a la primera. Los nombres de los hechos (`cofre:X`, `altar:a`, `enemigo:1`) están en `objetivos.js`.

## Enemigos

- `vida`: una fracción por ronda. `['2/4', '3/4']` son dos rondas.
- `meta`: si no se pone, hay que vaciarlo.
  - `'llenar'`: hay que completarlo hasta 1. `vida` es con cuánto empieza lleno.
  - `'comparar'`: cada rayo trae una fracción y hay que disparar la que pide. `vida` son los aciertos que faltan, `regla` es `'mayor'` o `'menor'` en cada ronda, y `pares` es `'abajo'` (mismo número de abajo), `'arriba'` o `'mixto'`.
- `conducta`: `salta`, `vuela`, `embiste`, `aparece`, `lanza`, `golem`, `borron`, `eclipse` o `balanza`.
- `vidaComo`: `'circulo'`, `'cuadro'` o `'barra'` muestra la vida como una figura, sin números.
- `velocidad`: 1 es normal; menos es más fácil.
- `dispara`: cada cuántos segundos lanza algo (0 = nunca). `tiro`: `'arco'` o `'recto'`.
- `dano`: cuánto corazón quita. 0.5 es medio corazón.
- `plataformas`: `[x, altura sobre el suelo, ancho]`. El escenario mide 640 de ancho.
- `dibujo` y `fondo`: nombres de la carpeta `dibujos/`.

## Llaves

Las `piezas` deben sumar exactamente 1. Las `intrusas` no sirven: están para que haya que pensar. Evita que una intrusa permita sumar 1 de otra manera.

## Música

Cada nota es un número: 0 es la nota base y +12 es una octava más arriba. Un punto es silencio. Cada valor dura medio pulso.

## Retos

Una figura se escribe `{ forma: 'circulo', partes: 4, pintadas: 1 }`. La forma puede ser `circulo`, `barra` o `cuadro`.

- Partes desiguales: `partes: [1, 3, 1, 2]`.
- Cuadro en cuadrícula: `columnas: 3`.
- Elegir cuáles van pintadas: `pintadas: [0, 2, 5]` (la primera es 0).

| Tipo | Qué hace el niño | Qué se escribe |
|---|---|---|
| `elegirFigura` | toca la figura correcta | `opciones` (figuras), `correcta` (posición, empieza en 0) |
| `elegirFraccion` | mira una figura y elige | `figura`, `opciones`, `correcta: '1/4'` |
| `cortar` | corta en partes iguales | `partes` |
| `pintar` | pinta una fracción | `forma`, `partes`, `objetivo: '2/4'` |
| `armar` | suma piezas | ver `isla1/retos.js` |
| `quitar` | resta piezas | ver `isla1/retos.js` |
| `completar` | pone las fichas que faltan | `operacion: ['3/5', '+', '?', '=', '5/5']`, `fichas` |
| `mosaico` | encaja figuras hasta formar 1 | ver `isla1/retos.js` |
| `escribir` | escribe la fracción pintada | `figura`; `contar: 'blancas'` pregunta por lo no pintado |
| `parejas` | une figuras y fracciones | `figuras` |
| `colorear` | pinta con varios colores | `forma`, `partes`, `pedidos: [{ color, fraccion }]` |
| `clasificar` | separa las que son 1 | `tarjetas: ['4/4', '3/4']` |
| `lunas` | encuentra lo que falta para 1 | `lunas: ['3/4', '2/6']`, sin valores iguales |
| `vaso` | llena justo hasta 1 | `inicio`, `jarras`, `usos` (cuántas jarras, opcional) |
| `comparar` | elige menor, igual o mayor | `a`, `b`, `figuras: true` para mostrar barras |
| `ordenar` | ordena de menor a mayor | `fracciones` |
| `recta` | ubica entre 0 y 1 | `partes`, `fracciones` |

Los colores de `colorear` son rojo, azul, amarillo y verde. `ayuda` se muestra cuando la respuesta no es correcta; los rompecabezas no la necesitan. En tercero conviene comparar fracciones con el mismo número de abajo (3/5 y 2/5) o el mismo de arriba (1/3 y 1/4).
