import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: '.',
  reporter: 'list',
  workers: 1,
  use: { baseURL: 'http://localhost:5180' },
  webServer: {
    command: 'npx vite --config lecciones/5-alturas/vite.config.ts --port 5180 --strictPort',
    url: 'http://localhost:5180',
    timeout: 60_000,
    cwd: '../..',
  },
})
