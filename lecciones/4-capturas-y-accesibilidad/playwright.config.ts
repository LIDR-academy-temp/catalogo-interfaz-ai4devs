import { defineConfig } from '@playwright/test'

// Las capturas se comparan contra la línea base de LINEA_BASE (por defecto, la de la carpeta
// lineas-base/). Todo se ejecuta dentro del contenedor: mismo sistema, mismo navegador, mismas
// tipografías, y por eso la comparación de píxeles es fiable.
export default defineConfig({
  testDir: '.',
  reporter: 'list',
  workers: 1,
  snapshotPathTemplate: `{testDir}/${process.env.LINEA_BASE ?? 'lineas-base'}/{arg}{ext}`,
  use: { baseURL: 'http://localhost:6007', viewport: { width: 400, height: 240 } },
  webServer: {
    command: 'npx storybook dev -p 6007 --ci --no-open',
    url: 'http://localhost:6007/iframe.html',
    timeout: 120_000,
    cwd: '../..',
  },
})
