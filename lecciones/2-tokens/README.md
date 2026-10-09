# Lección 2 · Un color con nombre aguanta un rediseño y uno escrito a pelo no

Aquí se reproduce lo que cuenta la lección: el azul de marca de una tienda de bicicletas, `#1D4ED8`, escrito en catorce sitios; la sustitución ciega por un azul más claro para el modo oscuro, que se equivoca en tres sitios y deja un borde sin contraste; y las tres capas de tokens, donde el mismo cambio toca cuatro líneas.

## Antes de empezar

```sh
make l2
```

Ejecuta los diez pasos de esta práctica, uno detrás de otro. Para uno solo: `make l2 PASO=1c`. No usa el navegador: son archivos de texto y tres scripts de Node.

## El escenario

La carpeta `tienda/` trae el CSS de la tienda de dos maneras: `a-pelo.css` (el azul escrito catorce veces; tres de ellas son el color de «enlace ya visitado», que casualmente vale lo mismo) y las tres capas (`primitivos.css`, `semanticos.css`, `componentes.css`, más `oscuro.css`). Los datos son de juguete: catorce reglas bastan para ver el mecanismo.

## Los pasos

**El azul escrito a pelo**
- `1a` · dónde aparece el azul: catorce usos.
- `1b` · la sustitución ciega por `#60A5FA`: las catorce líneas que cambian, tres de ellas enlaces visitados.
- `1c` y `1d` · el borde del campo con foco sobre blanco, con el azul claro (2,54:1, no llega a 3:1) y con el original (6,70:1).

**Con tres capas**
- `2a` · quién usa el color de acción principal: una búsqueda de una palabra.
- `2b` y `2c` · el modo oscuro es `oscuro.css`, que reapunta cuatro tokens semánticos, y ninguno es el del enlace visitado.
- `2d` · el borde con foco se ve en claro (sobre blanco) y en oscuro (sobre `#0F172A`).

**El vigilante**
- `3a` y `3b` · un script que busca valores literales fuera de la capa primitiva: catorce en el CSS a pelo, ninguno en la capa de componente.

## Rómpelo tú

- En `tienda/componentes.css` escribe `#1D4ED8` en una regla y ejecuta el paso `3b`: el vigilante cae.
- En `tienda/oscuro.css` reapunta también `--color-enlace-visitado` y pregúntate si el cambio de aspecto era el que querías.
- Pide a tu agente «un botón de peligro con un rojo suave» con y sin `tienda/semanticos.css` delante, y cuenta con `node lecciones/2-tokens/scripts/literales.mjs` cuántos valores literales te devuelve.
