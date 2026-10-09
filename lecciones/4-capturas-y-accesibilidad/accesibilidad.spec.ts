import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// La comprobación de accesibilidad automática (axe-core) sobre un estado declarado.
async function auditar(page: import('@playwright/test').Page, id: string) {
  await page.goto(`/iframe.html?id=${id}&viewMode=story`)
  await page.locator('#storybook-root button').first().waitFor()
  const { violations } = await new AxeBuilder({ page }).include('#storybook-root').analyze()
  const reglas = violations.map((v) => v.id).sort().join(', ')
  console.log(`${id}: ${violations.length} violaciones${reglas ? ' (' + reglas + ')' : ''}`)
  return violations.map((v) => v.id).sort()
}

test('acciones descuidadas', async ({ page }) => {
  expect(await auditar(page, 'acciones--descuidadas')).toEqual([])
})

test('acciones cuidadas', async ({ page }) => {
  expect(await auditar(page, 'acciones--cuidadas')).toEqual([])
})

// Lo que axe no puede juzgar: si el orden del teclado tiene sentido. Lo único que se puede
// hacer es mirar en qué orden recorre el teclado los botones y compararlo con el de la pantalla.
test('acciones con el orden del teclado invertido', async ({ page }) => {
  expect(await auditar(page, 'acciones--orden-invertido')).toEqual([])
  const enPantalla = await page.getByRole('button').evaluateAll((bs) =>
    bs.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left).map((b) => b.textContent))
  const alTabular: (string | null)[] = []
  for (let i = 0; i < 2; i++) {
    await page.keyboard.press('Tab')
    alTabular.push(await page.evaluate(() => document.activeElement?.textContent ?? null))
  }
  console.log(`en pantalla, de izquierda a derecha: ${enPantalla.join(' → ')}`)
  console.log(`con el teclado, con Tab: ${alTabular.join(' → ')}`)
})
