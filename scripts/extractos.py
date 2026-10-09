#!/usr/bin/env python3
"""Genera lecciones/*/esperado/<paso>.txt a partir de las salidas reales (.salidas/).

Cada extracto es una lista de fragmentos: para cada uno se toma, en orden, la primera línea de
la salida que lo contiene, tal cual (sin colores). Es lo mismo que publica la lección, recortado
sin la pila de llamadas ni las líneas de arranque. Se usa al escribir una lección; `make verificar`
comprueba después que la salida sigue conteniendo esas líneas.
"""
import re, sys, pathlib
ESC = re.compile(r'\x1b\[[0-9;]*m')
E = {
 '2-tokens': {
  '1a': ['12. .enlace:visited', '13. .menu a:visited', '14. .pie a:visited', '14 usos de #1D4ED8'],
  '1b': ['.enlace:visited { color: #60A5FA; }', '.menu a:visited { color: #60A5FA; }', '.pie a:visited { color: #60A5FA; }'],
  '1c': ['#60A5FA sobre #FFFFFF: 2.54:1'],
  '1d': ['#1D4ED8 sobre #FFFFFF: 6.70:1'],
  '2a': ['1. .boton-comprar', '2. .boton-seguir', '3. .progreso-carrito', '4. .insignia-nueva', '4 usos de color-accion-principal'],
  '2b': ['[data-tema="oscuro"] {', '--color-accion-principal: var(--azul-400);', '--color-enlace: var(--azul-400);', '--color-borde-foco: var(--azul-400);', '--color-marca-detalle: var(--azul-400);'],
  '2c': ['0'],
  '2d': ['#1D4ED8 sobre #FFFFFF: 6.70:1', '#60A5FA sobre #0F172A: 7.02:1'],
  '3a': ['a-pelo.css:2  valor literal #1D4ED8', 'a-pelo.css:3  valor literal #1D4ED8', '14 valores literales fuera de la capa primitiva'],
  '3b': ['0 valores literales fuera de la capa primitiva'],
 },
 '3-historias': {
  '1a': ['> Informacion', '> Exito', '> Advertencia', '> Error Corto', 'Tests  4 passed (4)'],
  '1b': ['× ', 'expected 647.125 to be less than or equal to 320', 'Tests  1 failed (1)'],
  '2a': ['> Error Reintentar', 'Tests  1 passed (1)'],
  '2b': ['× ', 'expected "onReintentar" to be called 1 times, but got 0 times', 'Tests  1 failed (1)'],
 },
 '4-capturas-y-accesibilidad': {
  '1a': ['captura de panel-tarjeta--operativo', 'captura de panel-tarjeta--en-mantenimiento', '2 passed'],
  '1b': ['> Operativo', '> En Mantenimiento', 'Tests  2 passed (2)'],
  '1c': ['✘  1 ', '✘  2 ', 'Expected an image 368px by 59px, received 368px by 53px. 1171 pixels (ratio 0.06 of all image pixels) are different.'],
  '1d': ['captura de panel-tarjeta--operativo', 'captura de panel-tarjeta--en-mantenimiento', '2 passed'],
  '2a': ['✘  1 ', '✓  2 ', 'pixels (ratio'],
  '3a': ['acciones--descuidadas: 2 violaciones (button-name, color-contrast)', 'acciones--cuidadas: 0 violaciones', 'acciones--orden-invertido: 0 violaciones', 'en pantalla, de izquierda a derecha: Editar → Eliminar', 'con el teclado, con Tab: Eliminar → Editar'],
 },
 '5-alturas': {
  '1a': ['Test Files  3 passed (3)', 'Tests  6 passed (6)'],
  '1b': ['✘  1 ', "Locator: getByText('Compra realizada: asiento A2')", 'Expected: visible', 'Error: element(s) not found'],
  '1c': ['✓  1 ', '1 passed'],
  '2a': ['×  storybook', 'Unable to find an accessible element with the role "alert"', 'value="4242"'],
  '2b': ['✘  1 ', "Locator: getByRole('alert')", 'Expected: "La tarjeta debe tener 16 dígitos"', 'Error: element(s) not found'],
  '3a': ['1 failed', 'el disparador tardó', 'error: failed to push some refs'],
  '3b': ['1 passed', 'el disparador tardó', '* [new branch]      main -> main'],
 },
}
raiz = pathlib.Path(__file__).resolve().parent.parent
mal = 0
for leccion, pasos in E.items():
    for paso, frag in pasos.items():
        salida = (raiz / '.salidas' / leccion / f'{paso}.txt').read_text().split('\n')
        i, res = 0, []
        for f in frag:
            while i < len(salida) and f not in ESC.sub('', salida[i]): i += 1
            if i >= len(salida): print(f'✗ {leccion}/{paso}: no está «{f}»'); mal += 1; break
            res.append(ESC.sub('', salida[i]).rstrip()); i += 1
        d = raiz / 'lecciones' / leccion / 'esperado'; d.mkdir(exist_ok=True)
        (d / f'{paso}.txt').write_text('\n'.join(res) + '\n')
sys.exit(1 if mal else 0)
