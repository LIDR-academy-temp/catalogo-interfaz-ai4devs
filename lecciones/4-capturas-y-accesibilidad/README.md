# Lección 4 · El fallo que pasa todas las pruebas en verde

Aquí se reproduce lo que cuenta la lección: un panel de control de flota cuyo hueco base pasa de 8 a 6 píxeles; la suite funcional sigue en verde y la comparación de capturas dice que algo cambió; aceptar el cambio sin mirarlo fija el defecto como referencia; una tarjeta con la hora produce un diferencial falso; y la comprobación de accesibilidad automática caza dos fallos y no ve un tercero.

## Antes de empezar

```sh
make l4
```

Ejecuta los seis pasos de esta práctica; tarda en torno a un minuto. Para uno solo: `make l4 PASO=1c`. Cada paso arranca Storybook dentro del contenedor y toma sus capturas con Chromium.

## El escenario

La carpeta `panel/` trae la tarjeta de un vehículo (con su icono de aviso cuando está en mantenimiento) y una tarjeta con la hora. `variantes/espacio-6.css` es el cambio de una línea. `acciones/` trae tres filas de acciones: una con fallos de accesibilidad, una arreglada y una con el orden del teclado invertido.

**La línea base no está guardada en el repositorio:** cada paso toma la suya con el hueco de 8 píxeles al empezar, porque el suavizado de las tipografías cambia entre procesadores y una captura guardada en un Mac no coincidiría en otra máquina.

## Los pasos

**El cambio de una línea**
- `1a` · la línea base y la comparación inmediata: dos capturas, ningún aviso.
- `1b` · con el hueco a 6, la suite funcional (las funciones de interacción de la tarjeta): en verde.
- `1c` · el mismo cambio, comparando capturas: en rojo, con la cantidad de píxeles distintos.
- `1d` · se acepta el cambio sin abrir las imágenes y se vuelve a comparar: en verde.

**El diferencial falso**
- `2a` · la tarjeta con la hora: tres segundos después y sin tocar nada, falla; con la hora fijada, pasa.

**Accesibilidad**
- `3a` · axe-core sobre las tres filas: `button-name` y `color-contrast` en la descuidada, ninguna en la arreglada, ninguna en la del orden invertido (y el teclado recorre los botones al revés de como se ven).

## Rómpelo tú

- Tras `make l4 PASO=1c` abre `test-results/` y mira las tres imágenes del estado en mantenimiento: la esperada, la recibida y el diferencial.
- En `panel/TarjetaVehiculo.tsx` pon un margen mayor al icono y mira si 8 píxeles sigue pasando.
- En `acciones/Acciones.tsx` pon `aria-label` al botón de la fila descuidada y ejecuta `3a`: queda el contraste.
- Pide a tu agente que arregle el contraste y revisa con `3a` qué reglas de axe siguen saltando.
