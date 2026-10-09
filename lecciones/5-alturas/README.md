# Lección 5 · Dónde acaba el componente y empieza el recorrido

Aquí se reproduce lo que cuenta la lección: una tienda de entradas con un recorrido de tres pantallas (elegir asiento, pagar, confirmar) donde cada pantalla funciona y el camino entre ellas está roto. Las historias de las tres pantallas pasan en verde y el recorrido falla; un defecto dentro de una pieza se ve distinto desde cada altura; y un disparador antes de publicar cancela la publicación cuando el recorrido falla.

## Antes de empezar

```sh
make l5
```

Ejecuta los siete pasos de esta práctica; tarda en torno a medio minuto. Para uno solo: `make l5 PASO=1b`. El recorrido arranca la tienda (Vite) dentro del contenedor y la conduce con Chromium.

## El escenario

La carpeta `tienda/` trae las tres pantallas, la aplicación que las compone (`Compra.tsx`) y las historias de cada pantalla. `variantes/CompraRota.tsx` es la composición tras «una limpieza» que quitó el guardado del asiento: las tres pantallas son idénticas y solo cambia el cableado. `variantes/PantallaPagoRota.tsx` es el formulario de pago con la validación «simplificada».

## Los pasos

**Cada pantalla funciona y el camino no**
- `1a` · con la composición rota, los seis estados de las tres pantallas, uno a uno: en verde.
- `1b` · con esa misma composición, el recorrido de principio a fin: en rojo, al final.
- `1c` · control: el recorrido con la composición buena.

**Un defecto dentro de una pieza, desde las dos alturas**
- `2a` · el formulario acepta una tarjeta de 4 dígitos, visto con la historia del pago: en rojo, con el nombre de la pieza y lo que la pieza tiene delante.
- `2b` · el mismo defecto conduciendo el producto: en rojo, al final del camino.

**El disparador antes de publicar**
- `3a` y `3b` · un repositorio de juguete con un `pre-push` que ejecuta el recorrido: con la composición rota cancela la publicación; con la buena, publica.

## Rómpelo tú

- En `tienda/pantallas.stories.tsx` añade `toHaveBeenCalledWith('A2')` a la historia del asiento elegido y ejecuta `1a` con la composición rota: esa afirmación **no** la caza, porque el asiento sale bien de la pantalla; el fallo está en quien lo guarda. Ahora rompe la propia pantalla y verás que esa afirmación sí.
- En `recorrido.spec.ts` quita el `Siguiente` y mira cuánto tarda en decir que no encuentra el botón.
- Cuenta cuántos recorridos tiene tu propio producto y cuántos de ellos son en realidad un estado de una pieza.
- Pide a tu agente «escribe pruebas de extremo a extremo» y luego «escribe este recorrido, estos pasos y esta comprobación al final», y compara el número de pruebas.
