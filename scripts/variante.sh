#!/bin/bash
# Uso: variante.sh <archivo-variante> <archivo-destino> -- <comando...>
# Pone la variante en el lugar del archivo, ejecuta el comando y deja el archivo como estaba,
# pase lo que pase. Así cada práctica prueba una variante del código sin tocar el resto.
set -u
cd "$(dirname "$0")/.."
VARIANTE="$1"; DESTINO="$2"; shift 3
COPIA=$(mktemp)
cp "$DESTINO" "$COPIA"
trap 'cp "$COPIA" "$DESTINO"; rm -f "$COPIA"' EXIT
cp "$VARIANTE" "$DESTINO"
"$@"
