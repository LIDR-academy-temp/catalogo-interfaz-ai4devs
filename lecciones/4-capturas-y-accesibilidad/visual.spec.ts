import { expect, test } from '@playwright/test'

// Una captura por estado declarado, siempre con el mismo navegador y las mismas condiciones.
for (const id of ['panel-tarjeta--operativo', 'panel-tarjeta--en-mantenimiento']) {
  test(`captura de ${id}`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=story`)
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`${id}.png`)
  })
}
