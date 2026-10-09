// Uso: node usos.mjs <archivo.css> <texto>
// Lista cada línea del archivo donde aparece <texto>: el selector y la propiedad que lo usa.
// Es lo que hace una búsqueda de una palabra, con el resultado ordenado.
import { readFileSync } from 'node:fs'
const [archivo, texto] = process.argv.slice(2)
const lineas = readFileSync(archivo, 'utf8').split('\n')
let n = 0
for (const linea of lineas) {
  const m = linea.match(/^\s*([^{]+?)\s*\{\s*([a-z-]+):\s*([^;]+);/)
  if (!m || !linea.includes(texto)) continue
  n++
  console.log(`${String(n).padStart(2)}. ${m[1]}  →  ${m[2]}`)
}
console.log(`${n} usos de ${texto}`)
