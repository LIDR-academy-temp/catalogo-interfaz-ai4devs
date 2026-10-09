// Uso: node contraste.mjs <color-1> <color-2> [mínimo]
// Calcula la relación de contraste de WCAG entre dos colores #RRGGBB y dice si llega al mínimo
// (3 por defecto, el que WCAG pide a los bordes de los controles de formulario).
const [a, b, minimo = '3'] = process.argv.slice(2)
const lum = (h) => {
  const [r, g, bl] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl
}
const [claro, oscuro] = [lum(a), lum(b)].sort((x, y) => y - x)
const ratio = (claro + 0.05) / (oscuro + 0.05)
const llega = ratio >= Number(minimo)
console.log(`${a} sobre ${b}: ${ratio.toFixed(2)}:1 (mínimo ${minimo}:1) ${llega ? 'se ve' : 'NO llega'}`)
process.exit(llega ? 0 : 1)
