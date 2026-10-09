#!/bin/bash
# Uso: l4.sh <caso>
# Los casos de la lección 4. Cada uno es autosuficiente: empieza tomando su propia línea base con
# el hueco de 8 píxeles, en este mismo equipo, así que no depende de capturas guardadas ni de
# la arquitectura del procesador (el suavizado de las tipografías cambia de una a otra).
set -u
cd "$(dirname "$0")/.."
D=lecciones/4-capturas-y-accesibilidad
PW="npx playwright test -c $D/playwright.config.ts"
ESPACIO6="./scripts/variante.sh $D/variantes/espacio-6.css $D/panel/espacio.css --"

linea_base() { # <carpeta> <archivo de pruebas>
  rm -rf "$1"; mkdir -p "$1"
  LINEA_BASE="../../$1" $PW "$D/$2" --update-snapshots > /dev/null 2>&1
}

case "$1" in
  con-8)         # la línea base y la comparación, sin tocar nada
    linea_base .tmp/lb visual.spec.ts
    LINEA_BASE=../../.tmp/lb $PW $D/visual.spec.ts ;;
  funcional-6)   # el hueco pasa a 6 y se lanza la suite funcional
    $ESPACIO6 npx vitest run --reporter=verbose --project=storybook $D/panel/tarjeta ;;
  captura-6)     # el hueco pasa a 6 y se compara con la línea base de 8
    linea_base .tmp/lb visual.spec.ts
    $ESPACIO6 env LINEA_BASE=../../.tmp/lb $PW $D/visual.spec.ts ;;
  aceptar-6)     # se acepta el cambio sin mirarlo y se vuelve a comparar
    linea_base .tmp/lb visual.spec.ts
    $ESPACIO6 env LINEA_BASE=../../.tmp/lb $PW $D/visual.spec.ts --update-snapshots > /dev/null 2>&1
    $ESPACIO6 env LINEA_BASE=../../.tmp/lb $PW $D/visual.spec.ts ;;
  reloj)         # una tarjeta con la hora: segunda captura tres segundos después, sin tocar nada
    linea_base .tmp/lr reloj.spec.ts
    sleep 3
    LINEA_BASE=../../.tmp/lr $PW $D/reloj.spec.ts ;;
  axe)
    $PW $D/accesibilidad.spec.ts ;;
  *) echo "caso desconocido: $1"; exit 2 ;;
esac
