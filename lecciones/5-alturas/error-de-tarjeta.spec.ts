import { expect, test } from '@playwright/test'

// El estado «tarjeta con menos de 16 dígitos» comprobado a la altura equivocada: conduciendo el
// producto entero hasta llegar al formulario de pago.
test('el formulario de pago avisa de una tarjeta corta', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'A2' }).click()
  await page.getByRole('button', { name: 'Siguiente' }).click()
  await page.getByLabel('Tarjeta').fill('4242')
  await page.getByRole('button', { name: 'Pagar' }).click()
  await expect(page.getByRole('alert')).toHaveText('La tarjeta debe tener 16 dígitos')
})
