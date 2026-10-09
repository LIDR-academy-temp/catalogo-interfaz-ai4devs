// Uso: node literales.mjs <archivo.css>...
// Falla si un archivo de componente escribe un color literal (#RRGGBB) en vez de un token.
// La capa primitiva es el único sitio donde un valor literal es legítimo, y no se le pasa.
import { readFileSync } from 'node:fs'
let total = 0
for (const archivo of process.argv.slice(2)) {
  readFileSync(archivo, 'utf8').split('\n').forEach((linea, i) => {
    const m = linea.match(/#[0-9A-Fa-f]{6}\b/)
    if (m) { total++; console.log(`${archivo}:${i + 1}  valor literal ${m[0]}`) }
  })
}
console.log(total ? `${total} valores literales fuera de la capa primitiva` : '0 valores literales fuera de la capa primitiva')
process.exit(total ? 1 : 0)
