import { expect, test } from '@playwright/test'

const id = 'panel-reloj--ultima-lectura'

test('captura de la tarjeta con la hora actual', async ({ page }) => {
  await page.goto(`/iframe.html?id=${id}&viewMode=story`)
  await expect(page.locator('#storybook-root')).toHaveScreenshot('reloj-sin-fijar.png')
})

test('captura de la tarjeta con la hora fijada', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-10-09T10:00:00') })
  await page.goto(`/iframe.html?id=${id}&viewMode=story`)
  await expect(page.locator('#storybook-root')).toHaveScreenshot('reloj-fijado.png')
})
