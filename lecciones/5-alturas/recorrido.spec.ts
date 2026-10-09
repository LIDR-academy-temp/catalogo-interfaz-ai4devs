import { expect, test } from '@playwright/test'

// El recorrido crítico: elegir asiento, pagar y recibir la confirmación. Conduce el producto
// entero desde fuera, como lo haría una persona.
test('comprar una entrada de principio a fin', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'A2' }).click()
  await page.getByRole('button', { name: 'Siguiente' }).click()
  await page.getByLabel('Tarjeta').fill('4242424242424242')
  await page.getByRole('button', { name: 'Pagar' }).click()
  await expect(page.getByText('Compra realizada: asiento A2')).toBeVisible()
})
