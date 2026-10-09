# Lección 3 · Una historia es la especificación ejecutable de un componente

Aquí se reproduce lo que cuenta la lección: un aviso de una herramienta de facturación con cuatro tonos, cuyo estado de error con un mensaje largo empuja el botón «Reintentar» fuera de la caja. Cuatro historias de los estados frecuentes pasan en verde; la historia del estado que casi nadie ve falla; y la misma historia del botón pasa o falla según lleve o no función de interacción.

## Antes de empezar

```sh
make l3
```

Ejecuta los cuatro pasos de esta práctica. Para uno solo: `make l3 PASO=1b`. Cada historia se abre en un Chromium de verdad dentro del contenedor y, si lleva función de interacción, se ejecuta.

## El escenario

La carpeta `aviso/` trae el componente (`Aviso.tsx`), una copia con el botón sin conectar (`AvisoRoto.tsx`) y cuatro archivos de historias. Los argumentos de cada historia son los datos que declaran el estado.

## Los pasos

- `1a` · las cuatro historias de los estados frecuentes, en verde.
- `1b` · la historia del error con el mensaje largo: su función de interacción comprueba que el botón queda dentro de la caja, y falla.
- `2a` · la historia del error sin función de interacción, contra el componente con el botón sin conectar: en verde.
- `2b` · la misma historia con función de interacción (pulsa «Reintentar» y mira que el aviso lo comunica): en rojo.

## Rómpelo tú

- En `aviso/Aviso.tsx` cambia `whiteSpace: 'nowrap'` por `'normal'` y ejecuta el paso `1b`: el botón vuelve a caber.
- Escribe una quinta historia con un mensaje de una sola palabra enorme (sin espacios) y mira si el arreglo anterior aguanta.
- Pide a tu agente «añade las historias que faltan para los estados que este componente admite» y compara con las cuatro que ya hay.
- Para ver los controles, ejecuta `npm run storybook` dentro del contenedor y abre cualquier historia: cambia el mensaje a mano hasta que rompa.
