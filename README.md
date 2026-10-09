# Un catálogo para el agente y pruebas que miran el aspecto: banco de comprobación

Los ejemplos de las lecciones de sistema de diseño y pruebas de interfaz (AI4Devs, Módulo 12), listos para ejecutarlos tú. Cada lección enseña una salida real: un azul de marca que se sustituye en catorce sitios y en tres no era el azul de marca, una suite en verde con un icono pegado a una matrícula, un recorrido que falla cuando cada pantalla funciona. Aquí los lanzas con un comando y ves **la misma salida**.

La forma de usarlo: lees la lección, ejecutas su práctica, comparas lo que ves con lo que cuenta la lección y **rompes tú el código** (cada práctica trae sugerencias) para ver el rojo con tus ojos.

## Qué necesitas

- **Docker**, con Docker Compose. En Windows, dentro de Windows Subsystem for Linux (WSL).
- **make** y **git**.

No hace falta instalar Node ni navegadores: todo corre en un contenedor (el de Playwright, con Node 24 y Chromium). Las capturas de la lección 4 se toman siempre ahí dentro, con el mismo sistema y las mismas tipografías, y por eso la comparación de píxeles es fiable en cualquier máquina.

## Arranque

```sh
git clone https://github.com/LIDR-academy/catalogo-interfaz-ai4devs.git
cd catalogo-interfaz-ai4devs
make l3
```

La primera vez descarga la imagen de Playwright (unos 3,5 GB) y las dependencias, así que tarda un buen rato. Después, cada práctica tarda unos segundos por paso.

## Las prácticas

| Lección | Qué se comprueba | Comando |
|---|---|---|
| [`2-tokens`](lecciones/2-tokens) | El azul escrito a pelo frente a un token con nombre: qué cambia al pedir modo oscuro, y un vigilante de valores literales | `make l2` |
| [`3-historias`](lecciones/3-historias) | Una historia por estado, el estado que nadie miraba y la función de interacción que convierte una imagen en una comprobación | `make l3` |
| [`4-capturas-y-accesibilidad`](lecciones/4-capturas-y-accesibilidad) | Una suite en verde con el aspecto roto, la comparación de capturas, el diferencial falso y lo que ve y no ve la comprobación de accesibilidad | `make l4` |
| [`5-alturas`](lecciones/5-alturas) | Seis historias en verde con el recorrido roto, el mismo defecto visto desde las dos alturas y un disparador antes de publicar | `make l5` |

Cada carpeta trae un `README.md` con lo que enseña cada paso y cómo romperlo, el código de la práctica y `pasos.tsv` con los comandos exactos. Para ejecutar un solo paso: `make l4 PASO=1c`.

## Lo que no está aquí

- **El proyecto FlowSync.** Estas prácticas usan componentes y datos de juguete, uno por escenario de cada lección, para que se vea el mecanismo sin un volcado de código. Lo que depende de FlowSync lo verás en el ejercicio del módulo.
- **Chromatic.** La comparación de capturas de la lección 4 se hace con Playwright (`toHaveScreenshot`), que es el mismo mecanismo (captura, comparación con una línea base, un cambio que alguien tiene que mirar) sin crear ninguna cuenta. Chromatic añade a eso las capturas en navegadores en la nube y una pantalla para revisar los cambios.
- **Un agente.** Ninguna práctica ejecuta uno. Cada lección propone, en su README, un reto para hacer con el tuyo.

## Si algo no coincide con la lección

```sh
make verificar
```

Ejecuta todos los pasos y comprueba que cada salida contiene, en orden, las líneas que publica su lección. Los tiempos, las cantidades de píxeles y las rutas temporales se ignoran porque cambian en cada ejecución. Si una lección cambia sus ejemplos y este repositorio no, aquí sale en rojo.

## Si rompes algo

```sh
make reset
```

Apaga lo que haya quedado levantado y borra las dependencias instaladas.
