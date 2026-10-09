import { defineConfig } from 'vitest/config'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'

// Cada historia es una prueba: se abre en un navegador de verdad y, si lleva función de
// interacción, se ejecuta. Todo dentro del contenedor.
export default defineConfig({
  optimizeDeps: { include: ['react', 'react-dom', 'react/jsx-dev-runtime', 'react/jsx-runtime'] },
  test: {
    projects: [
      {
        extends: true,
        plugins: [storybookTest({ configDir: '.storybook' })],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
})
